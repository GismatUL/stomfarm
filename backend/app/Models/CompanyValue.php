<?php

namespace App\Models;

class CompanyValue extends ContentModel
{
    protected $table = 'company_values';

    protected array $translatable = ['title', 'text'];

    protected $casts = ['is_active' => 'boolean'];
}
