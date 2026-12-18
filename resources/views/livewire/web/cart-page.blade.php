<div>
    <h1 class="text-3xl font-extrabold text-ink">{{ __('سلة الهدايا 🎁') }}</h1>

    @if (empty($items))
        <div class="mt-16 flex flex-col items-center text-center">
            <span class="flex size-24 items-center justify-center rounded-full bg-blush text-5xl">🎁</span>
            <p class="mt-5 text-xl font-extrabold text-ink">{{ __('سلتك فاضية لسه') }}</p>
            <p class="mt-1 text-sm text-mocha">{{ __('املاها هدايا تفرّح اللي بتحبهم') }}</p>
            <a href="{{ route('web.products') }}" wire:navigate class="mt-6 rounded-lg bg-brand px-10 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:bg-brand-dark">
                {{ __('تسوق دلوقتي') }}
            </a>
        </div>
    @else
        @if (session('custom_card_saved'))
            <p class="mt-4 rounded-2xl bg-[#E8F5E9] p-3 text-center text-sm font-extrabold text-[#2E7D32]">{{ __('كارتك الخاص اتحفظ واتضاف لطلبك 🎉') }}</p>
        @endif

        @if ($freeShippingAt > 0)
            @php
                $remaining = max(0, $freeShippingAt - $itemsTotal);
                $pct = min(100, round($itemsTotal / $freeShippingAt * 100));
            @endphp
            <div class="mt-6 flex items-center gap-4 rounded-2xl border border-sand bg-surface p-4 sm:p-5">
                <span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-blush text-2xl">🚚</span>
                <div class="min-w-0 flex-1">
                    @if ($remaining > 0)
                        <p class="text-sm font-extrabold text-ink">{{ __('فاضلك') }} <span class="text-brand">{{ number_format($remaining) }} ج.م</span> {{ __('والتوصيل يبقى') }} <span class="text-brand">{{ __('مجاني!') }}</span></p>
                    @else
                        <p class="text-sm font-extrabold text-brand">{{ __('مبروك! 🎉 التوصيل بقى مجاني على طلبك') }}</p>
                    @endif
                    <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-sand" role="progressbar" aria-valuenow="{{ $pct }}" aria-valuemin="0" aria-valuemax="100">
                        <div class="h-full rounded-lg bg-brand transition-all duration-500" style="width: {{ $pct }}%"></div>
                    </div>
                </div>
                <div class="shrink-0 text-center">
                    <p class="text-lg font-extrabold leading-tight text-ink">{{ number_format($freeShippingAt) }}</p>
                    <p class="text-xs font-bold text-mocha">{{ __('ج.م') }}</p>
                </div>
            </div>
        @endif

        <div class="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {{-- Items + extras --}}
            <div class="space-y-6 lg:col-span-2">
                {{-- Items --}}
                <div class="overflow-hidden rounded-2xl border border-sand bg-surface">
                    @foreach ($items as $item)
                        <div @class(['flex items-center gap-4 p-4', 'border-t border-sand' => ! $loop->first]) wire:key="item-{{ $item['id'] }}">
                            <span class="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-sand">
                                @if ($item['image'])
                                    <img src="{{ $item['image'] }}" alt="" class="size-full object-cover">
                                @else
                                    <span class="text-2xl">🎁</span>
                                @endif
                            </span>

                            <div class="min-w-0 flex-1">
                                <p class="truncate text-sm font-extrabold text-ink">{{ $item['name'] }}</p>
                                <p class="mt-0.5 text-sm font-bold text-brand">{{ number_format($item['price']) }} {{ __('ج.م') }}</p>
                            </div>

                            <div class="flex items-center gap-1 rounded-full border border-sand p-0.5">
                                <button type="button" wire:click="increment({{ $item['id'] }})" class="flex size-8 items-center justify-center rounded-full text-brand transition hover:bg-blush" aria-label="{{ __('زيادة') }}">
                                    <svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
                                </button>
                                <span class="w-7 text-center text-sm font-extrabold">{{ $item['qty'] }}</span>
                                <button type="button" wire:click="decrement({{ $item['id'] }})" class="flex size-8 items-center justify-center rounded-full text-brand transition hover:bg-blush" aria-label="{{ __('تقليل') }}">
                                    <svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14"/></svg>
                                </button>
                            </div>

                            <button type="button" wire:click="remove({{ $item['id'] }})" class="flex size-9 items-center justify-center rounded-full text-mocha/40 transition hover:bg-blush hover:text-brand" aria-label="{{ __('حذف') }}">
                                <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                            </button>
                        </div>
                    @endforeach
                </div>

                {{-- Wrap options --}}
                @if ($wraps->isNotEmpty())
                    <div class="rounded-2xl border border-sand bg-surface p-5">
                        <h2 class="text-lg font-extrabold text-ink">{{ __('🎀 غلف هديتك') }} <span class="text-xs font-bold text-mocha/60">{{ __('(اختياري — دوس تاني للإلغاء)') }}</span></h2>
                        <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                            @foreach ($wraps as $wrap)
                                @php $wImg = $wrap->image ? \Illuminate\Support\Facades\Storage::disk('public')->url($wrap->image) : null; @endphp
                                <button
                                    type="button"
                                    wire:click="selectWrap({{ $wrap->id }})"
                                    wire:key="wrap-{{ $wrap->id }}"
                                    @class([
                                        'rounded-2xl border-2 p-3 text-center transition',
                                        'border-brand bg-blush' => $wrapId === $wrap->id,
                                        'border-sand bg-surface hover:border-brand/40' => $wrapId !== $wrap->id,
                                    ])
                                >
                                    <span class="mx-auto flex size-14 items-center justify-center overflow-hidden rounded-xl bg-sand">
                                        @if ($wImg)<img src="{{ $wImg }}" alt="" class="size-full object-cover">@else 🎀 @endif
                                    </span>
                                    <p class="mt-2 truncate text-xs font-extrabold text-ink">{{ $wrap->name }}</p>
                                    <p class="text-xs font-bold text-brand">{{ number_format($wrap->price) }} {{ __('ج.م') }}</p>
                                </button>
                            @endforeach
                        </div>
                    </div>
                @endif

                {{-- Card options --}}
                @if ($cards->isNotEmpty())
                    <div class="rounded-2xl border border-sand bg-surface p-5">
                        <h2 class="text-lg font-extrabold text-ink">{{ __('💌 بطاقة معايدة') }} <span class="text-xs font-bold text-mocha/60">{{ __('(اختياري)') }}</span></h2>

                        @if ($customCardImage)
                            <div class="mt-4 flex items-center gap-3 rounded-2xl border-2 border-brand bg-blush p-3">
                                <img src="{{ asset('storage/' . $customCardImage) }}" alt="{{ __('كارتك المخصص') }}" class="h-16 w-32 rounded-xl border border-sand object-cover">
                                <div class="min-w-0 flex-1">
                                    <p class="text-sm font-extrabold text-ink">{{ __('كارتك الخاص جاهز 🎨') }}</p>
                                    <p class="text-xs font-bold text-brand">{{ $customCardSettingPrice > 0 ? number_format($customCardSettingPrice) . ' ' . __('ج.م') : __('مجاناً') }}</p>
                                </div>
                                <a href="{{ route('web.card-studio') }}" wire:navigate class="text-xs font-extrabold text-mocha transition hover:text-brand">{{ __('تصميم جديد') }}</a>
                                <button type="button" wire:click="removeCustomCard" class="text-xs font-extrabold text-brand hover:underline">{{ __('حذف') }}</button>
                            </div>
                        @else
                            <a href="{{ route('web.card-studio') }}" wire:navigate class="mt-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-brand/40 bg-cream p-4 transition hover:border-brand hover:bg-blush/40">
                                <span class="flex items-center gap-3">
                                    <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush text-xl">🎨</span>
                                    <span>
                                        <span class="block text-sm font-extrabold text-ink">{{ __('صمّم كارتك بنفسك ✨') }}</span>
                                        <span class="block text-xs font-bold text-mocha">{{ __('اكتب رسالتك وزيّنها على ذوقك — في دقيقة واحدة') }}</span>
                                    </span>
                                </span>
                                <span class="shrink-0 text-xs font-extrabold text-brand">{{ $customCardSettingPrice > 0 ? number_format($customCardSettingPrice) . ' ' . __('ج.م') : __('مجاناً') }}</span>
                            </a>
                        @endif
                        <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                            @foreach ($cards as $card)
                                @php $cImg = $card->image ? \Illuminate\Support\Facades\Storage::disk('public')->url($card->image) : null; @endphp
                                <button
                                    type="button"
                                    wire:click="selectCard({{ $card->id }})"
                                    wire:key="card-{{ $card->id }}"
                                    @class([
                                        'rounded-2xl border-2 p-3 text-center transition',
                                        'border-brand bg-blush' => $cardId === $card->id,
                                        'border-sand bg-surface hover:border-brand/40' => $cardId !== $card->id,
                                    ])
                                >
                                    <span class="mx-auto flex size-14 items-center justify-center overflow-hidden rounded-xl bg-sand">
                                        @if ($cImg)<img src="{{ $cImg }}" alt="" class="size-full object-cover">@else 💌 @endif
                                    </span>
                                    <p class="mt-2 truncate text-xs font-extrabold text-ink">{{ $card->name }}</p>
                                    <p class="text-xs font-bold text-brand">{{ number_format($card->price) }} {{ __('ج.م') }}</p>
                                </button>
                            @endforeach
                        </div>

                        @if ($cardId)
                            <textarea
                                wire:model.live.debounce.500ms="cardMessage"
                                rows="3"
                                maxlength="500"
                                placeholder="{{ __('اكتب رسالتك اللي هتتكتب في البطاقة… ✍️') }}"
                                class="mt-4 w-full rounded-2xl border border-sand bg-cream p-4 text-sm font-bold text-ink placeholder:text-mocha/50 focus:border-brand focus:outline-none"
                            ></textarea>
                        @endif
                    </div>
                @endif
            </div>

            {{-- Summary --}}
            <div class="h-fit rounded-2xl border border-sand bg-surface p-5 lg:sticky lg:top-24">
                <h2 class="text-lg font-extrabold text-ink">{{ __('ملخص الطلب') }}</h2>
                <div class="mt-4 space-y-2.5 text-sm">
                    <div class="flex justify-between text-mocha"><span>{{ __('المنتجات') }}</span><span>{{ number_format($itemsTotal) }} ج.م</span></div>
                    @if ($wrapPrice > 0)
                        <div class="flex justify-between text-mocha"><span>{{ __('التغليف') }}</span><span>{{ number_format($wrapPrice) }} ج.م</span></div>
                    @endif
                    @if ($cardPrice > 0)
                        <div class="flex justify-between text-mocha"><span>{{ __('بطاقة المعايدة') }}</span><span>{{ number_format($cardPrice) }} ج.م</span></div>
                    @endif
                    <div class="flex justify-between text-mocha"><span>{{ __('التوصيل') }}</span><span @class(['text-xs', 'font-extrabold text-brand' => $freeShippingAt > 0 && $itemsTotal >= $freeShippingAt])>{{ $freeShippingAt > 0 && $itemsTotal >= $freeShippingAt ? __('مجاني 🎉') : __('بيتحدد حسب محافظتك') }}</span></div>
                    <div class="flex justify-between border-t border-sand pt-3 text-base font-extrabold text-ink">
                        <span>{{ __('الإجمالي') }}</span>
                        <span class="text-brand">{{ number_format($itemsTotal + $wrapPrice + $cardPrice) }} ج.م @if (! ($freeShippingAt > 0 && $itemsTotal >= $freeShippingAt))<span class="text-xs font-bold text-mocha">{{ __('+ الشحن') }}</span>@endif</span>
                    </div>
                </div>

                <a
                    href="{{ route('web.checkout') }}"
                    wire:navigate
                    class="mt-5 block w-full rounded-lg bg-brand py-3.5 text-center text-base font-extrabold text-white shadow-lg transition hover:bg-brand-dark active:scale-[0.98]"
                >
                    {{ __('إتمام الطلب') }}
                </a>
                <a href="{{ route('web.products') }}" wire:navigate class="mt-3 block text-center text-sm font-bold text-mocha hover:text-brand">
                    {{ __('كمّل تسوق') }}
                </a>
            </div>
        </div>
    @endif
</div>
