<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GiftOption extends Model
{
    protected $fillable = ['kind', 'key', 'label', 'price', 'is_active', 'sort_order'];

    public const KINDS = [
        'paper' => 'ورق التغليف',
        'ribbon' => 'شرايط الستان',
        'env' => 'الأظرف',
        'card' => 'الكارت',
    ];

    protected function casts(): array
    {
        return ['price' => 'decimal:2', 'is_active' => 'boolean'];
    }

    /** [key => price] للخامات المفعلة من نوع معين */
    public static function prices(string $kind): array
    {
        return self::where('kind', $kind)->where('is_active', true)
            ->orderBy('sort_order')
            ->pluck('price', 'key')
            ->map(fn ($p) => (float) $p)
            ->all();
    }

    public static function label(string $kind, int $key): ?string
    {
        return self::where('kind', $kind)->where('key', $key)->value('label');
    }
}
