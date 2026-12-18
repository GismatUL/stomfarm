<?php

namespace App\Models;

class Certificate extends ContentModel
{
    protected $table = 'certificates';

    protected array $translatable = ['title', 'issuer'];

    protected $casts = ['issued_at' => 'date', 'expires_at' => 'date', 'is_active' => 'boolean'];
}
