<a
    href="{{ route('web.cart') }}"
    x-data="{ pop: false, opening: false }"
    x-on:cart-updated.window="pop = false; $nextTick(() => { pop = true; setTimeout(() => pop = false, 600) })"
    x-on:click.prevent="if (opening) return; opening = true; setTimeout(() => window.location = $el.href, 520)"
    :class="{ 'cart-pop': pop, 'gift-opening': opening }"
    class="gift-cart relative flex h-10 items-center justify-center gap-1.5 rounded-full px-2.5 text-brand transition"
    aria-label="{{ __('سلة الهدايا') }}"
>
    <style>
        .gift-cart .gift-lid{transform-box:fill-box;transform-origin:center 85%;transition:transform .45s cubic-bezier(.34,1.45,.64,1)}
        .gift-cart .gift-body{transform-box:fill-box;transform-origin:center bottom;transition:transform .45s cubic-bezier(.34,1.45,.64,1)}
        .gift-cart .gift-spark{opacity:0;transform-box:fill-box;transform-origin:center bottom;transition:opacity .25s ease .12s,transform .45s cubic-bezier(.3,1.4,.6,1) .08s;transform:translateY(4px) scale(.3)}
        .gift-cart:hover .gift-lid{transform:translateY(-1.2px) rotate(-6deg)}
        .gift-cart.gift-opening .gift-lid{transform:translateY(-7px) rotate(-24deg)}
        .gift-cart.gift-opening .gift-body{transform:scaleY(.94)}
        .gift-cart.gift-opening .gift-spark{opacity:1;transform:translateY(-3.5px) scale(1)}
    </style>
    <svg @class(['size-7', 'cart-nudge' => $count > 0]) viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {{-- وش مبهج بيطلع لما البوكس يتفتح --}}
        <g class="gift-spark">
            <circle cx="12" cy="8.2" r="2.6" fill="#F7B5C8"/>
            <circle cx="11" cy="7.8" r=".45" fill="#8c2f45"/>
            <circle cx="13" cy="7.8" r=".45" fill="#8c2f45"/>
            <path d="M11 9.1q1 .9 2 0" stroke="#8c2f45" stroke-width=".7" stroke-linecap="round"/>
        </g>
        {{-- جسم البوكس --}}
        <g class="gift-body">
            <rect x="5" y="11.5" width="14" height="9.5" rx="1.6" fill="#d81d35"/>
            <rect x="10.6" y="11.5" width="2.8" height="9.5" fill="#fff" opacity=".92"/>
            <rect x="5" y="11.5" width="14" height="2.1" rx="1" fill="#b70011"/>
        </g>
        {{-- غطا البوكس + الفيونكة --}}
        <g class="gift-lid">
            <rect x="3.8" y="8.6" width="16.4" height="3.6" rx="1.4" fill="#c01029"/>
            <rect x="10.6" y="8.6" width="2.8" height="3.6" fill="#fff" opacity=".92"/>
            <path d="M12 8.4c-3.2.3-4.6-1.1-4.2-2.5.3-1.2 2-1.4 3 .1.5.8.9 1.6 1.2 2.4.3-.8.7-1.6 1.2-2.4 1-1.5 2.7-1.3 3-.1.4 1.4-1 2.8-4.2 2.5Z" fill="#b70011"/>
        </g>
    </svg>
    @if ($count > 0)
        <span class="absolute -top-0.5 -end-0.5 flex size-5 items-center justify-center rounded-full bg-accent text-[11px] font-extrabold text-brand-dark">
            {{ $count > 9 ? '9+' : $count }}
        </span>
    @endif
</a>
