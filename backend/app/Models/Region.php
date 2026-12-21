<?php

namespace App\Models;

class Region extends ContentModel
{
    protected $table = 'regions';

    protected array $translatable = ['name', 'address'];

    public const KINDS = ['hq', 'warehouse', 'region'];

    protected $casts = ['lat' => 'float', 'lng' => 'float', 'is_active' => 'boolean'];
}
