<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('gift_options', function (Blueprint $table) {
            $table->id();
            $table->string('kind'); // paper, ribbon, env, card
            $table->unsignedInteger('key'); // رقم الخامة في ملفات الاستوديو
            $table->string('label');
            $table->decimal('price', 8, 2)->default(0);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->unique(['kind', 'key']);
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->json('gift_options')->nullable()->after('custom_card_image');
        });

        $now = now();
        $rows = [];
        $papers = [[9, 'غصن ذهبي'], [0, 'كريز'], [4, 'ديزي'], [2, 'فراشات'], [3, 'فضاء'], [5, 'ورد ملوّن'], [18, 'زهور'], [6, 'جرائد'], [1, 'كرافت']];
        foreach ($papers as $i => [$key, $label]) {
            $rows[] = ['kind' => 'paper', 'key' => $key, 'label' => $label, 'price' => 100, 'sort_order' => $i];
        }
        $ribbons = ['نبيتي', 'أزرق ملكي', 'لافندر', 'سماوي', 'رمادي', 'أخضر نعناعي'];
        foreach ($ribbons as $i => $label) {
            $rows[] = ['kind' => 'ribbon', 'key' => $i, 'label' => 'شريطة ' . $label, 'price' => 0, 'sort_order' => $i];
        }
        $envs = ['كريمي', 'ذهبي', 'برتقالي', 'أسود', 'أحمر'];
        foreach ($envs as $i => $label) {
            $rows[] = ['kind' => 'env', 'key' => $i, 'label' => 'ظرف ' . $label, 'price' => 0, 'sort_order' => $i];
        }
        $rows[] = ['kind' => 'card', 'key' => 0, 'label' => 'كارت عادي', 'price' => 0, 'sort_order' => 0];
        $rows[] = ['kind' => 'card', 'key' => 1, 'label' => 'كارت مزخرف', 'price' => 50, 'sort_order' => 1];

        foreach ($rows as &$r) {
            $r['is_active'] = true;
            $r['created_at'] = $now;
            $r['updated_at'] = $now;
        }

        DB::table('gift_options')->insert($rows);
    }

    public function down(): void
    {
        Schema::dropIfExists('gift_options');
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn('gift_options');
        });
    }
};
