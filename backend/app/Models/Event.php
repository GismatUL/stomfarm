<?php

namespace App\Models;

class Event extends ContentModel
{
    protected $table = 'events';

    protected array $translatable = ['title', 'summary', 'body', 'location'];

    public const TYPES = ['exhibition', 'conference', 'seminar', 'other'];

    protected $casts = ['date_start' => 'date', 'date_end' => 'date', 'is_active' => 'boolean'];

    public function photos(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(EventPhoto::class)->orderBy('sort')->orderBy('id');
    }
}
