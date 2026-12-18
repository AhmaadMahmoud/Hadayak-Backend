<?php

namespace App\Http\Controllers;

use App\Models\GiftOption;
use App\Models\Governorate;
use App\Models\Product;
use App\Models\Setting;
use App\Services\WebCart;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class GiftCartController extends Controller
{
    /** بيانات الإعداد المشتركة بين صفحتي الاستوديو */
    private function config(): array
    {
        $items = collect(WebCart::items())->map(fn ($i) => [
            'id' => $i['id'],
            'name' => $i['name'],
            'desc' => '',
            'price' => (float) $i['price'],
            'image' => $i['image'],
            'qty' => (int) $i['qty'],
        ])->values();

        return [
            'items' => $items,
            'papers' => (object) GiftOption::prices('paper'),
            'ribbons' => (object) GiftOption::prices('ribbon'),
            'envs' => (object) GiftOption::prices('env'),
            'cardPaid' => (float) (GiftOption::prices('card')[1] ?? 0),
            'freeAt' => (float) Setting::get('free_shipping_threshold', 0),
            'governorates' => Governorate::where('is_active', true)->orderBy('sort_order')
                ->get()->map(fn ($g) => [$g->name, (float) $g->shipping_fee])->values(),
            'gift' => WebCart::gift(),
            'count' => WebCart::count(),
        ];
    }

    public function index()
    {
        return view('gift-studio.cart', $this->config());
    }

    public function card()
    {
        return view('gift-studio.card', $this->config());
    }

    /** مزامنة كميات السلة من الاستوديو */
    public function qty(Request $request)
    {
        $data = $request->validate(['id' => 'required|integer', 'qty' => 'required|integer|min:0|max:99']);
        $items = WebCart::items();

        if (! isset($items[$data['id']])) {
            // إضافة منتج جديد من الكتالوج مش بتحصل من هنا
            return response()->json(['ok' => true]);
        }

        if ($data['qty'] <= 0) {
            WebCart::remove($data['id']);
        } else {
            $items[$data['id']]['qty'] = $data['qty'];
            session(['webcart.items' => $items]);
        }

        return response()->json(['ok' => true, 'count' => WebCart::count()]);
    }

    /** اعتماد التغليف والكارت وحفظهم في السلة قبل الدفع */
    public function confirm(Request $request)
    {
        $data = $request->validate([
            'wrap' => 'required|integer|min:-1',
            'bow' => 'required|integer|min:-1',
            'env' => 'required|integer|min:0',
            'card' => 'required|in:none,free,paid',
            'faces' => 'nullable|string',
        ]);

        $papers = GiftOption::prices('paper');
        $ribbons = GiftOption::prices('ribbon');
        $envs = GiftOption::prices('env');
        $cardPaid = (float) (GiftOption::prices('card')[1] ?? 0);

        $wrapPrice = ($data['wrap'] >= 0 ? ($papers[$data['wrap']] ?? 0) : 0)
            + ($data['bow'] >= 0 ? ($ribbons[$data['bow']] ?? 0) : 0);

        $cardPrice = $data['card'] === 'none' ? 0
            : (($data['card'] === 'paid' ? $cardPaid : 0) + ($envs[$data['env']] ?? 0));

        // صورة الكارت بوشّيه
        $imagePath = null;
        if ($data['card'] !== 'none' && $data['faces']) {
            $prefix = 'data:image/jpeg;base64,';
            if (str_starts_with($data['faces'], $prefix)) {
                $binary = base64_decode(substr($data['faces'], strlen($prefix)), true);
                if ($binary !== false && strlen($binary) > 1000 && strlen($binary) <= 12 * 1024 * 1024) {
                    $imagePath = 'custom-cards/' . now()->format('Ymd') . '-' . Str::lower(Str::random(12)) . '.jpg';
                    Storage::disk('public')->put($imagePath, $binary);
                }
            }
        }

        WebCart::setGift([
            'wrap_price' => $wrapPrice,
            'card_price' => $cardPrice,
            'card_image' => $imagePath,
            'selections' => ['wrap' => $data['wrap'], 'bow' => $data['bow'], 'env' => $data['env'], 'card' => $data['card']],
            'labels' => array_values(array_filter([
                $data['wrap'] >= 0 ? 'ورق: ' . (GiftOption::label('paper', $data['wrap']) ?? $data['wrap']) : 'بدون تغليف',
                $data['bow'] >= 0 ? (GiftOption::label('ribbon', $data['bow']) ?? '') : null,
                $data['card'] !== 'none' ? (GiftOption::label('env', $data['env']) ?? '') : null,
                $data['card'] === 'none' ? 'بدون كارت' : ($data['card'] === 'paid' ? 'كارت مزخرف' : 'كارت عادي'),
            ])),
        ]);

        return response()->json(['ok' => true]);
    }
}
