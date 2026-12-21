<?php

namespace App\Models;

class Brand extends ContentModel
{
    protected $table = 'brands';

    protected array $translatable = ['country', 'description'];

    public const STATUSES = ['current', 'former'];

    protected $casts = ['is_active' => 'boolean'];

    public function documents(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(BrandDocument::class)->orderBy('sort')->orderBy('id');
    }
}
