<?php

namespace App\Filament\Resources\GiftOptions;

use App\Filament\Resources\GiftOptions\Pages\ManageGiftOptions;
use App\Models\GiftOption;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\TextInputColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Grouping\Group;
use Filament\Tables\Table;
use UnitEnum;

class GiftOptionResource extends Resource
{
    protected static ?string $model = GiftOption::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedGift;

    protected static string|UnitEnum|null $navigationGroup = 'الموقع';

    protected static ?string $navigationLabel = 'خامات التغليف والكارت';

    protected static ?string $modelLabel = 'خامة';

    protected static ?string $pluralModelLabel = 'خامات التغليف والكارت';

    protected static ?int $navigationSort = 3;

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('sort_order')
            ->defaultGroup(
                Group::make('kind')
                    ->label('النوع')
                    ->getTitleFromRecordUsing(fn (GiftOption $record): string => GiftOption::KINDS[$record->kind] ?? $record->kind)
            )
            ->paginated(false)
            ->columns([
                TextColumn::make('label')->label('الخامة')->weight('bold'),
                TextInputColumn::make('price')->label('السعر (ج.م)')->rules(['numeric', 'min:0']),
                ToggleColumn::make('is_active')->label('مفعلة'),
            ])
            ->filters([
                SelectFilter::make('kind')->label('النوع')->options(GiftOption::KINDS),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageGiftOptions::route('/'),
        ];
    }
}
