<x-web.layout title="{{ __('سلة الهدايا') }}" description="جرّب ورق التغليف والشرايط واختار ظرف الكارت. شوف شكل هديتك قبل إتمام الطلب.">
    <link rel="stylesheet" href="{{ asset('gift-studio/style.css') }}?v=5">
    <b id="count" hidden></b>
<div class="gift-studio-page">
 <div class="page-title">
  <h1>{{ __('سلة الهدايا') }}</h1>
  <button class="clear more" data-action="products"><i data-icon="bagplus"></i>{{ __('كمّل تسوّق') }}</button>
 </div>
 <div id="layout" class="layout">
  <section class="builder panel" id="builder" aria-label="{{ __('تخصيص الهدية') }}">
   <div class="tabs" role="group" aria-label="{{ __('مراحل التخصيص') }}"></div>
   <div id="center"></div>
   <div id="options"></div>
  </section>
  <aside id="summary" class="summary panel" aria-label="{{ __('ملخص الطلب') }}"></aside>
 </div>
 <div id="empty" hidden></div>
<div id="mobileBar"></div>
<dialog id="modal"><div id="popup"></div></dialog>
<div id="toast" role="status" hidden></div>
</div>

<script>
window.HDK = {
  csrf: @json(csrf_token()),
  i18n: @json(app()->getLocale() === 'en' ? trans()->getLoader()->load('en', '*', '*') : null),
  cartUrl: @json(route('web.cart')),
  cardUrl: @json(route('web.cart.card')),
  qtyUrl: @json(route('web.cart.qty')),
  confirmUrl: @json(route('web.cart.confirm')),
  checkoutUrl: @json(route('web.checkout')),
  productsUrl: @json(route('web.products')),
  items: @json($items),
  papers: @json($papers),
  ribbons: @json($ribbons),
  envs: @json($envs),
  cardPaid: @json($cardPaid),
  freeAt: @json($freeAt),
  governorates: @json($governorates),
  gift: @json($gift)
};
</script>

<script>document.querySelectorAll('a[wire\\:navigate]').forEach(a => a.removeAttribute('wire:navigate'))</script>
<script src="{{ asset('gift-studio/satin.js') }}?v=5"></script>
<script src="{{ asset('gift-studio/app.js') }}?v=5"></script>
</x-web.layout>