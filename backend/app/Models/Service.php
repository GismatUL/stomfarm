<?php

namespace App\Models;

class Service extends ContentModel
{
    protected $table = 'services';

    protected array $translatable = ['title', 'text'];

    protected $casts = ['is_active' => 'boolean'];
}
