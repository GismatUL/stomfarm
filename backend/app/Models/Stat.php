<?php

namespace App\Models;

class Stat extends ContentModel
{
    protected $table = 'stats';

    protected array $translatable = ['label'];

    public const GROUPS = ['main', 'logistics'];

    protected $casts = ['is_active' => 'boolean'];
}
