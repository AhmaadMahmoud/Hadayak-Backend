<div>
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 class="text-3xl font-extrabold text-ink">{{ __('المنتجات') }}</h1>

        <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            {{-- Search --}}
            <div class="group relative w-full sm:w-80">
                <input
                    type="search"
                    wire:model.live.debounce.400ms="search"
                    placeholder="{{ __('بتدور على إيه؟') }}"
                    class="h-11 w-full rounded-lg border border-ink/10 bg-surface ps-11 pe-4 text-sm font-semibold text-ink shadow-sm transition placeholder:font-normal placeholder:text-mocha/60 hover:border-ink/20 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
                >
                <svg class="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-mocha/50 transition group-focus-within:text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>
            </div>

            {{-- Sort --}}
            <div class="relative w-full sm:w-auto">
                <select
                    wire:model.live="sort"
                    class="h-11 w-full appearance-none rounded-lg border border-ink/10 bg-surface ps-4 pe-10 text-sm font-semibold text-ink shadow-sm transition hover:border-ink/20 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 sm:w-auto"
                >
                    <option value="default">{{ __('الترتيب المقترح') }}</option>
                    <option value="newest">{{ __('الأحدث') }}</option>
                    <option value="price_asc">{{ __('السعر: من الأقل للأعلى') }}</option>
                    <option value="price_desc">{{ __('السعر: من الأعلى للأقل') }}</option>
                </select>
                <svg class="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-mocha/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
        </div>
    </div>

    <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-4" x-data="{ filtersOpen: false }">
        {{-- Filters sidebar --}}
        <aside class="lg:col-span-1">
            {{-- زرار الفلاتر على الموبايل --}}
            <button
                type="button"
                @click="filtersOpen = ! filtersOpen"
                class="flex w-full items-center justify-between rounded-lg border border-sand bg-surface px-4 py-3 text-sm font-extrabold text-ink lg:hidden"
            >
                <span class="flex items-center gap-2">
                    <svg class="size-4 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5h18M6 12h12M10 19h4"/></svg>
                    {{ __('الفلاتر') }}
                </span>
                <svg class="size-4 text-mocha transition-transform" :class="filtersOpen && 'rotate-180'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
            </button>

            <div class="mt-3 space-y-5 lg:mt-0 lg:block" :class="filtersOpen ? 'block' : 'hidden'">
                {{-- الأقسام --}}
                <div class="rounded-2xl border border-sand bg-surface p-4">
                    <h2 class="flex items-center gap-2 text-sm font-extrabold text-ink">
                        <span class="flex size-7 items-center justify-center rounded-lg bg-blush text-sm">🎁</span>
                        {{ __('الأقسام') }}
                    </h2>
                    <div class="mt-3 space-y-1">
                        <button
                            type="button"
                            wire:click="selectCategory(null)"
                            @class([
                                'flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-bold transition',
                                'bg-brand text-white' => ! $categoryId,
                                'text-mocha hover:bg-blush hover:text-brand' => $categoryId,
                            ])
                        >{{ __('الكل') }}</button>
                        @foreach ($categories as $category)
                            <button
                                type="button"
                                wire:click="selectCategory({{ $category->id }})"
                                wire:key="cat-{{ $category->id }}"
                                @class([
                                    'flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-bold transition',
                                    'bg-brand text-white' => $categoryId === $category->id,
                                    'text-mocha hover:bg-blush hover:text-brand' => $categoryId !== $category->id,
                                ])
                            >{{ $category->name }}</button>
                        @endforeach
                    </div>
                </div>

                {{-- الميزانية --}}
                <div class="rounded-2xl border border-sand bg-surface p-4">
                    <h2 class="flex items-center gap-2 text-sm font-extrabold text-ink">
                        <span class="flex size-7 items-center justify-center rounded-lg bg-blush text-sm">💰</span>
                        {{ __('الميزانية') }}
                    </h2>
                    <div class="mt-3 space-y-1">
                        @foreach (\App\Livewire\Web\Products::BUDGETS as $key => [$label, $min, $max])
                            <button
                                type="button"
                                wire:click="selectBudget('{{ $key }}')"
                                wire:key="budget-{{ $key }}"
                                @class([
                                    'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold transition',
                                    'bg-accent/20 text-brand-dark' => $budget === $key,
                                    'text-mocha hover:bg-blush hover:text-brand' => $budget !== $key,
                                ])
                            >
                                <span @class([
                                    'flex size-4 shrink-0 items-center justify-center rounded-full border-2',
                                    'border-brand' => $budget === $key,
                                    'border-sand' => $budget !== $key,
                                ])>
                                    @if ($budget === $key)<span class="size-2 rounded-full bg-brand"></span>@endif
                                </span>
                                {{ __($label) }} {{ __('ج.م') }}
                            </button>
                        @endforeach
                    </div>
                </div>

                @if ($categoryId || $budget)
                    <button
                        type="button"
                        wire:click="clearFilters"
                        class="w-full rounded-lg border border-sand bg-surface px-4 py-2.5 text-xs font-extrabold text-mocha transition hover:border-brand hover:text-brand"
                    >
                        {{ __('مسح الفلاتر ✕') }}
                    </button>
                @endif
            </div>
        </aside>

        {{-- Grid --}}
        <div class="lg:col-span-3">
            @if ($products->isEmpty())
                <div class="mt-10 flex flex-col items-center text-center">
                    <span class="flex size-20 items-center justify-center rounded-full bg-blush text-4xl">🔍</span>
                    <p class="mt-4 text-lg font-extrabold text-ink">
                        {{ trim((string) $search) !== '' ? __('ملقيناش حاجة باسم ":search"', ['search' => $search]) : __('مفيش منتجات هنا لسه') }}
                    </p>
                    <p class="mt-1 text-sm text-mocha">{{ __('جرب قسم تاني أو كلمة تانية 🎁') }}</p>
                </div>
            @else
                <div class="grid grid-cols-2 gap-4 sm:grid-cols-3" wire:loading.class="opacity-50">
                    @foreach ($products as $product)
                        <x-web.product-card :product="$product" wire:key="p-{{ $product->id }}" />
                    @endforeach
                </div>

                <div class="mt-8">
                    {{ $products->links() }}
                </div>
            @endif
        </div>
    </div>
</div>
