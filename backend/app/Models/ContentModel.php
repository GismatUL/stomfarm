<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use App\Support\SiteCache;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/**
 * Base for every editable piece of site content. Saving or deleting any row clears the public API cache.
 */
abstract class ContentModel extends Model
{
    use HasTranslations;

    protected $guarded = ['id'];

    /** @var list<string> */
    protected array $translatable = [];

    protected static function booted(): void
    {
        static::saved(fn () => SiteCache::flush());
        static::deleted(fn () => SiteCache::flush());
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where($this->qualifyColumn('is_active'), true);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy($this->qualifyColumn('sort'))->orderBy($this->qualifyColumn('id'));
    }
}
