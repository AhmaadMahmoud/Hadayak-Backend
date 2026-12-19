<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Setting;
use Illuminate\Support\Facades\Http;

/**
 * التكامل مع Kashier (Payment Sessions API).
 * المفاتيح من config/services.php → .env، والتفعيل من إعدادات المتجر.
 */
class Kashier
{
    public static function enabled(): bool
    {
        return (bool) (int) Setting::get('card_payment_enabled', 0)
            && config('services.kashier.merchant_id')
            && config('services.kashier.api_key')
            && config('services.kashier.secret_key');
    }

    protected static function apiBase(): string
    {
        return config('services.kashier.mode') === 'live'
            ? 'https://api.kashier.io'
            : 'https://test-api.kashier.io';
    }

    /**
     * ينشئ جلسة دفع عند Kashier ويرجع لينك صفحة الدفع.
     */
    public static function checkoutUrl(Order $order): string
    {
        $order->loadMissing(['address', 'user']);

        // معرّف فريد لكل محاولة دفع (إعادة المحاولة بتعمل جلسة جديدة)
        $sessionOrderId = $order->number . '-' . now()->format('ymdHis');

        $response = Http::withHeaders([
                'Authorization' => config('services.kashier.secret_key'),
                'api-key' => config('services.kashier.api_key'),
            ])
            ->acceptJson()
            ->post(static::apiBase() . '/v3/payment/sessions', [
                'merchantId' => config('services.kashier.merchant_id'),
                'order' => $sessionOrderId,
                'amount' => number_format((float) $order->total, 2, '.', ''),
                'currency' => 'EGP',
                'mode' => config('services.kashier.mode', 'test'),
                'type' => 'external',
                'display' => app()->getLocale() === 'en' ? 'en' : 'ar',
                'expireAt' => now()->addHours(2)->toIso8601String(),
                'maxFailureAttempts' => 5,
                'allowedMethods' => 'card,wallet',
                'merchantRedirect' => route('kashier.return'),
                'serverWebhook' => route('kashier.webhook'),
                'description' => 'Hdayak order ' . $order->number,
                'metaData' => ['order_number' => $order->number],
                'customer' => [
                    'reference' => (string) ($order->user_id ?: $order->number),
                ],
            ])
            ->throw()
            ->json();

        $order->forceFill(['payment_reference' => $sessionOrderId])->save();

        return $response['sessionUrl'];
    }

    /**
     * التحقق من توقيع الـ webhook (هيدر x-kashier-signature).
     * البايلود بيتبني من data حسب signatureKeys مرتبة أبجديًا بصيغة query string (RFC 3986)
     * والمفتاح هو الـ Payment API Key.
     */
    public static function validWebhookSignature(array $data, ?string $signature): bool
    {
        $apiKey = config('services.kashier.api_key');

        $keys = $data['signatureKeys'] ?? [];

        if (! $signature || ! $apiKey || ! is_array($keys) || $keys === []) {
            return false;
        }

        $keys = array_map('strval', $keys);
        sort($keys);

        $pairs = [];

        foreach ($keys as $key) {
            if (! array_key_exists($key, $data)) {
                continue;
            }

            $value = $data[$key];

            if (is_bool($value)) {
                $value = $value ? 'true' : 'false';
            }

            $pairs[] = rawurlencode($key) . '=' . rawurlencode((string) $value);
        }

        return hash_equals(hash_hmac('sha256', implode('&', $pairs), $apiKey), $signature);
    }

    /**
     * التحقق من توقيع باراميترات الرجوع (merchantRedirect).
     * كل الباراميترات بترتيب وصولها ما عدا signature و mode، والمفتاح الـ Payment API Key.
     */
    public static function validRedirectSignature(array $query): bool
    {
        $signature = $query['signature'] ?? null;
        $apiKey = config('services.kashier.api_key');

        if (! $signature || ! $apiKey) {
            return false;
        }

        unset($query['signature'], $query['mode']);

        $pairs = [];

        foreach ($query as $key => $value) {
            if (is_array($value)) {
                continue;
            }

            $pairs[] = $key . '=' . $value;
        }

        return hash_equals(hash_hmac('sha256', implode('&', $pairs), $apiKey), $signature);
    }

    /**
     * يلاقي الطلب من معرّف جلسة الدفع أو رقم الطلب.
     */
    public static function findOrder(?string $merchantOrderId, ?string $metaOrderNumber = null): ?Order
    {
        if ($metaOrderNumber && ($order = Order::where('number', $metaOrderNumber)->first())) {
            return $order;
        }

        if (! $merchantOrderId) {
            return null;
        }

        return Order::where('payment_reference', $merchantOrderId)
            ->orWhere('number', $merchantOrderId)
            ->first();
    }
}
