<?php

namespace App\Models;

class TeamMember extends ContentModel
{
    protected $table = 'team_members';

    protected array $translatable = ['name', 'position', 'bio'];

    protected $casts = ['is_leadership' => 'boolean', 'is_active' => 'boolean'];

    public function parent(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(TeamMember::class, 'parent_id');
    }

    public function children(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(TeamMember::class, 'parent_id');
    }
}
