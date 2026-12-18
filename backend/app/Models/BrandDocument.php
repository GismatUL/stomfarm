<?php

namespace App\Models;

class BrandDocument extends ContentModel
{
    protected $table = 'brand_documents';

    protected array $translatable = [];

    public function brand(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Brand::class);
    }
}
