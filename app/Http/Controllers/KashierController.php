<?php

namespace App\Http\Controllers;

use App\Mail\OrderConfirmed;
use App\Services\Kashier;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class KashierController extends Controller
{
    /**
     * Webhook نتيجة الدفع — ده مصدر الحقيقة الوحيد.
     */
    public function webhook(Request $request)
    {
        $data = (array) $request->input('data', []);
        $event = (string) $request->input('event', '');

        if (! Kashier::validWebhookSignature($data, $request->header('x-kashier-signature'))) {
            return response()->json(['message' => 'invalid signature'], 403);
        }

        $order = Kashier::findOrder(
            data_get($data, 'merchantOrderId'),
            data_get($data, 'metaData.order_number'),
        );

        if (! $order) {
            return response()->json(['message' => 'order not found'], 404);
        }

        $status = strtoupper((string) data_get($data, 'status'));
        $success = $status === 'SUCCESS';
        $isRefund = in_array($event, ['refund', 'void'], true);

        // تسجيل المعاملة مرة واحدة بس (الـ webhook ممكن يتبعت أكتر من مرة)
        $order->transactions()->firstOrCreate(
            ['provider' => 'kashier', 'transaction_id' => (string) data_get($data, 'transactionId')],
            [
                'amount_cents' => (int) round(((float) data_get($data, 'amount', 0)) * 100),
                'success' => $success,
                'is_refund' => $isRefund,
                'payload' => $data,
            ],
        );

        if ($isRefund && $success) {
            $order->update(['payment_status' => 'refunded']);
        } elseif ($success) {
            if ($order->payment_status !== 'paid') {
                $order->update(['payment_status' => 'paid']);

                if ($order->user?->email) {
                    try {
                        Mail::to($order->user->email)->send(new OrderConfirmed($order));
                    } catch (\Throwable $e) {
                        report($e);
                    }
                }
            }
        } elseif ($status === 'FAILURE' && $order->payment_status !== 'paid') {
            $order->update(['payment_status' => 'failed']);
        }

        return response()->json(['message' => 'ok']);
    }

    /**
     * رجوع العميل من صفحة الدفع — عرض فقط، الاعتماد الفعلي على الـ webhook.
     */
    public function return(Request $request)
    {
        $query = $request->query();

        $success = Kashier::validRedirectSignature($query)
            && strtoupper((string) $request->query('paymentStatus')) === 'SUCCESS';

        $order = Kashier::findOrder($request->query('merchantOrderId') ?: $request->query('orderId'));

        session()->flash('payment_result', $success ? 'success' : 'failed');

        return $order
            ? redirect()->route('web.order', $order)
            : redirect()->route('web.orders');
    }
}
