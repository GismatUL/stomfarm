<?php

namespace App\Models;

class LocalPartner extends ContentModel
{
    protected $table = 'local_partners';

    protected array $translatable = ['description'];

    protected $casts = ['is_active' => 'boolean'];
}
