<?php

namespace App\Models;

class Catalog extends ContentModel
{
    protected $table = 'catalogs';

    protected array $translatable = ['title'];

    protected $casts = ['is_active' => 'boolean'];
}
