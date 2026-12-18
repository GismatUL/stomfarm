<?php

namespace App\Models;

class EventPhoto extends ContentModel
{
    protected $table = 'event_photos';

    protected array $translatable = [];

    public function event(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Event::class);
    }
}
