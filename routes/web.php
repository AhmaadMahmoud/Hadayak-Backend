<?php

use App\Livewire\Web\Auth\Login;
use App\Livewire\Web\Auth\Register;
use App\Livewire\Web\Auth\Verify;
use App\Livewire\Web\CartPage;
use App\Livewire\Web\Checkout;
use App\Livewire\Web\Home;
use App\Livewire\Web\OrderShow;
use App\Livewire\Web\Orders;
use App\Livewire\Web\Products;
use App\Livewire\Web\ServiceOrder;
use App\Livewire\Web\ProductShow;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

// ===== المتجر =====
Route::get('/', Home::class)->name('web.home');
Route::get('/products', Products::class)->name('web.products');
Route::get('/products/{product}', ProductShow::class)->name('web.product');
Route::get('/services/{service}', ServiceOrder::class)->name('web.service');
Route::get('/cart', [\App\Http\Controllers\GiftCartController::class, 'index'])->name('web.cart');
Route::get('/cart/card', [\App\Http\Controllers\GiftCartController::class, 'card'])->name('web.cart.card');
Route::post('/cart/qty', [\App\Http\Controllers\GiftCartController::class, 'qty'])->name('web.cart.qty');
Route::post('/cart/confirm', [\App\Http\Controllers\GiftCartController::class, 'confirm'])->name('web.cart.confirm');
Route::redirect('/card-studio', '/cart/card')->name('web.card-studio');
Route::get('/checkout', Checkout::class)->name('web.checkout');

// ===== الحساب =====
Route::get('/login', Login::class)->name('web.login');
Route::get('/register', Register::class)->name('web.register');
Route::get('/verify', Verify::class)->name('web.verify');

Route::post('/logout', function () {
    Auth::logout();
    session()->invalidate();
    session()->regenerateToken();

    return redirect()->route('web.home');
})->name('web.logout');

Route::get('/orders', Orders::class)->name('web.orders');
Route::get('/orders/{order}', OrderShow::class)->name('web.order');

// ===== صفحات ثابتة =====
Route::view('/about', 'pages.about')->name('web.about');
Route::view('/contact', 'pages.contact')->name('web.contact');
Route::view('/privacy', 'pages.privacy')->name('web.privacy');
Route::view('/returns', 'pages.returns')->name('web.returns');

// رجوع العميل من صفحة دفع Paymob
Route::get('/payment/return', [\App\Http\Controllers\PaymobController::class, 'return'])->name('paymob.return');

// رجوع العميل من صفحة دفع Kashier
Route::get('/payment/kashier/return', [\App\Http\Controllers\KashierController::class, 'return'])->name('kashier.return');

Route::get('/lang/{locale}', function (string $locale) {
    abort_unless(in_array($locale, ['ar', 'en'], true), 404);
    session()->put('locale', $locale);

    return redirect()->back()->withCookie(cookie('hdk_lang', $locale, 60 * 24 * 365));
})->name('web.lang');
