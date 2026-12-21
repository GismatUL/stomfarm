<?php

namespace App\Models;

class TimelineItem extends ContentModel
{
    protected $table = 'timeline_items';

    protected array $translatable = ['title', 'text'];

    protected $casts = ['is_active' => 'boolean'];
}
