<div class="mx-auto max-w-3xl">
    <nav class="flex items-center gap-2 text-xs font-bold text-mocha/70">
        <a href="{{ route('web.orders') }}" wire:navigate class="hover:text-brand">{{ __('طلباتي') }}</a>
        <span>/</span>
        <span class="text-ink">{{ $order->number }}</span>
    </nav>

    {{-- Header --}}
    <div class="mt-5 flex items-center justify-between rounded-2xl border border-sand bg-surface p-5">
        <div>
            <p class="text-lg font-extrabold text-ink">{{ $order->number }}</p>
            <p class="mt-1 text-xs text-mocha">{{ $order->created_at->translatedFormat('d M Y — h:i A') }}</p>
        </div>
        <span
            @class([
                'rounded-full px-4 py-1.5 text-sm font-bold',
                'bg-blush text-brand-dark' => in_array($order->status, ['pending', 'confirmed']),
                'bg-[#FFF8E1] text-[#B26A00]' => in_array($order->status, ['preparing', 'delivering']),
                'bg-[#E8F5E9] text-[#2E7D32]' => $order->status === 'delivered',
                'bg-sand text-mocha/60' => $order->status === 'cancelled',
            ])
        >{{ __(\App\Models\Order::STATUSES[$order->status] ?? $order->status) }}</span>
    </div>

    @if (session('payment_result') === 'success')
        <p class="mt-4 rounded-2xl bg-[#E8F5E9] p-3 text-center text-sm font-extrabold text-[#2E7D32]">{{ __('تم الدفع بنجاح 🎉 وجاري تأكيده — طلبك قيد التجهيز') }}</p>
    @elseif (session('payment_result') === 'failed')
        <p class="mt-4 rounded-2xl bg-blush p-3 text-center text-sm font-bold text-brand">{{ __('عملية الدفع ما كملتش 😔 تقدر تحاول تاني من الزرار اللي تحت') }}</p>
    @elseif (session('payment_result') === 'init_failed')
        <p class="mt-4 rounded-2xl bg-blush p-3 text-center text-sm font-bold text-brand">{{ __('طلبك اتسجل بس حصلت مشكلة في فتح صفحة الدفع — جرب من الزرار اللي تحت') }}</p>
    @endif

    @if ($order->payment_method === 'card' && in_array($order->payment_status, ['pending', 'failed']) && $order->status !== 'cancelled' && \App\Services\Paymob::enabled())
        <button type="button" wire:click="payNow" wire:loading.attr="disabled" class="mt-4 w-full rounded-lg bg-brand px-8 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:bg-brand-dark disabled:opacity-60">
            {{ __('إتمام الدفع بالبطاقة 💳') }}
        </button>
    @endif

    @if ($error)
        <p class="mt-4 rounded-2xl bg-blush p-3 text-center text-sm font-bold text-brand">{{ $error }}</p>
    @endif

    {{-- Items --}}
    <div class="mt-5 overflow-hidden rounded-2xl border border-sand bg-surface">
        @foreach ($order->items as $item)
            <div @class(['flex items-center justify-between gap-4 p-4', 'border-t border-sand' => ! $loop->first])>
                <div class="flex items-center gap-3">
                    <span class="flex size-10 items-center justify-center rounded-xl bg-blush">🎁</span>
                    <div>
                        <p class="text-sm font-extrabold text-ink">{{ $item->product_name }}</p>
                        <p class="text-xs text-mocha">{{ __('الكمية:') }} {{ $item->qty }}</p>
                    </div>
                </div>
                <span class="text-sm font-extrabold text-brand">{{ number_format($item->price * $item->qty) }} {{ __('ج.م') }}</span>
            </div>
        @endforeach
    </div>

    {{-- Delivery --}}
    <div class="mt-4 rounded-2xl border border-sand bg-surface p-5">
        @if ($order->delivery_type === 'gift')
            <p class="mb-3 rounded-xl bg-blush px-4 py-2.5 text-sm font-bold text-brand">
                🎀 {{ __('هدية لـ') }} {{ $order->recipient_name }} — <span dir="ltr">{{ $order->recipient_phone }}</span>
            </p>
        @endif
        @if ($order->address)
            <p class="flex items-center gap-2 text-sm text-mocha">
                <span class="text-base">📍</span>
                {{ $order->address->area }} — {{ $order->address->street }}{{ $order->address->building ? ' — '.__('عمارة').' '.$order->address->building : '' }}
            </p>
        @endif
        @if ($order->card_message)
            <p class="mt-3 rounded-xl bg-cream p-4 text-sm leading-relaxed text-mocha">💌 {{ $order->card_message }}</p>
        @endif
    </div>

    {{-- Totals --}}
    <div class="mt-4 space-y-2.5 rounded-2xl border border-sand bg-surface p-5 text-sm">
        <div class="flex justify-between text-mocha"><span>{{ __('المنتجات') }}</span><span>{{ number_format($order->items_total) }} {{ __('ج.م') }}</span></div>
        @if ($order->wrap_price > 0)
            <div class="flex justify-between text-mocha"><span>{{ __('التغليف') }}</span><span>{{ number_format($order->wrap_price) }} {{ __('ج.م') }}</span></div>
        @endif
        @if ($order->card_price > 0)
            <div class="flex justify-between text-mocha"><span>{{ __('بطاقة المعايدة') }}</span><span>{{ number_format($order->card_price) }} {{ __('ج.م') }}</span></div>
        @endif
        <div class="flex justify-between text-mocha"><span>{{ __('التوصيل') }}</span><span>{{ number_format($order->delivery_fee) }} {{ __('ج.م') }}</span></div>
        <div class="flex justify-between border-t border-sand pt-3 text-base font-extrabold text-ink">
            <span>{{ __('الإجمالي') }}</span><span class="text-brand">{{ number_format($order->total) }} {{ __('ج.م') }}</span>
        </div>
        <p class="pt-1 text-xs text-mocha/70">{{ __('وسيلة الدفع:') }} {{ __(\App\Models\Order::PAYMENT_METHODS[$order->payment_method] ?? $order->payment_method) }}</p>
    </div>

    {{-- Cancel --}}
    @if ($order->status === 'pending')
        <button
            type="button"
            wire:click="confirmCancel"
            class="mt-5 w-full rounded-2xl border border-brand/20 bg-blush p-4 text-sm font-extrabold text-brand transition hover:bg-brand hover:text-white"
        >
            {{ __('إلغاء الطلب') }}
        </button>
    @endif

    {{-- Cancel confirmation --}}
    @if ($confirmingCancel)
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" wire:click.self="dismissCancel">
            <div class="w-full max-w-sm rounded-3xl bg-surface p-7 text-center">
                <span class="mx-auto flex size-14 items-center justify-center rounded-full bg-blush text-3xl">😢</span>
                <h3 class="mt-4 text-lg font-extrabold text-ink">{{ __('متأكد إنك عايز تلغي الطلب؟') }}</h3>
                <p class="mt-2 text-sm text-mocha">{{ __('الطلب :number هيتلغي وأي كميات محجوزة هترجع للمتجر.', ['number' => $order->number]) }}</p>
                <div class="mt-6 flex flex-col gap-3">
                    <button type="button" wire:click="cancelOrder" wire:loading.attr="disabled"
                        class="w-full rounded-lg bg-brand py-3.5 text-sm font-extrabold text-white transition hover:bg-brand-dark disabled:opacity-60">
                        <span wire:loading.remove wire:target="cancelOrder">{{ __('أيوه، الغي الطلب') }}</span>
                        <span wire:loading wire:target="cancelOrder">{{ __('جاري الإلغاء…') }}</span>
                    </button>
                    <button type="button" wire:click="dismissCancel"
                        class="w-full rounded-full border border-sand py-3.5 text-sm font-extrabold text-ink transition hover:bg-cream">
                        {{ __('لأ، كمّل الطلب') }}
                    </button>
                </div>
            </div>
        </div>
    @endif
</div>
