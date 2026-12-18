<?php

namespace App\Services;

/**
 * سلة الموقع — session-based زي سلة التطبيق بالظبط.
 * العناصر: [product_id => ['id','name','price','image','qty']]
 */
class WebCart
{
    public static function items(): array
    {
        return session('webcart.items', []);
    }

    public static function count(): int
    {
        return (int) collect(self::items())->sum('qty');
    }

    public static function itemsTotal(): float
    {
        return (float) collect(self::items())->sum(fn ($i) => $i['price'] * $i['qty']);
    }

    public static function add(int $id, string $name, float $price, ?string $image = null, int $qty = 1): void
    {
        $items = self::items();

        if (isset($items[$id])) {
            $items[$id]['qty'] += $qty;
        } else {
            $items[$id] = ['id' => $id, 'name' => $name, 'price' => $price, 'image' => $image, 'qty' => $qty];
        }

        session(['webcart.items' => $items]);
    }

    public static function increment(int $id): void
    {
        $items = self::items();

        if (isset($items[$id])) {
            $items[$id]['qty']++;
            session(['webcart.items' => $items]);
        }
    }

    public static function decrement(int $id): void
    {
        $items = self::items();

        if (isset($items[$id])) {
            $items[$id]['qty']--;

            if ($items[$id]['qty'] <= 0) {
                unset($items[$id]);
            }

            session(['webcart.items' => $items]);
        }
    }

    public static function remove(int $id): void
    {
        $items = self::items();
        unset($items[$id]);
        session(['webcart.items' => $items]);
    }

    // ===== التغليف =====
    public static function setWrap(?int $id, float $price = 0): void
    {
        session(['webcart.wrap_id' => $id, 'webcart.wrap_price' => $id ? $price : 0]);
    }

    public static function wrapId(): ?int
    {
        return session('webcart.wrap_id');
    }

    public static function wrapPrice(): float
    {
        if ($gift = self::gift()) {
            return (float) ($gift['wrap_price'] ?? 0);
        }

        return (float) session('webcart.wrap_price', 0);
    }

    // ===== بطاقة المعايدة =====
    public static function setCard(?int $id, float $price = 0, ?string $message = null): void
    {
        session([
            'webcart.card_id' => $id,
            'webcart.card_price' => $id ? $price : 0,
            'webcart.card_message' => $id ? $message : null,
        ]);

        // اختيار كارت جاهز بيلغي الكارت المخصص
        if ($id) {
            session(['webcart.custom_card_image' => null, 'webcart.custom_card_price' => 0]);
        }
    }

    // ===== الكارت المخصص (ستوديو التصميم) =====
    public static function setCustomCard(?string $imagePath, float $price = 0): void
    {
        session([
            'webcart.custom_card_image' => $imagePath,
            'webcart.custom_card_price' => $imagePath ? $price : 0,
        ]);

        // الكارت المخصص بيلغي الكارت الجاهز
        if ($imagePath) {
            session(['webcart.card_id' => null, 'webcart.card_price' => 0]);
        }
    }

    public static function customCardImage(): ?string
    {
        if ($gift = self::gift()) {
            return $gift['card_image'] ?? null;
        }

        return session('webcart.custom_card_image');
    }

    // ===== استوديو التغليف والكارت (السلة الجديدة) =====
    public static function setGift(?array $gift): void
    {
        session(['webcart.gift' => $gift]);
    }

    public static function gift(): ?array
    {
        return session('webcart.gift');
    }

    public static function cardId(): ?int
    {
        return session('webcart.card_id');
    }

    public static function cardPrice(): float
    {
        if ($gift = self::gift()) {
            return (float) ($gift['card_price'] ?? 0);
        }

        if (self::customCardImage()) {
            return (float) session('webcart.custom_card_price', 0);
        }

        return (float) session('webcart.card_price', 0);
    }

    public static function cardMessage(): ?string
    {
        return session('webcart.card_message');
    }

    public static function clear(): void
    {
        session()->forget('webcart');
    }
}
