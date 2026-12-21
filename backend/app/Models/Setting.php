<?php

namespace App\Models;

use App\Support\SiteCache;
use Illuminate\Database\Eloquent\Model;

/**
 * Key/value settings. Value is JSON: a string, a list, or {"az","en","ru"} for translated text.
 */
class Setting extends Model
{
    protected $guarded = ['id'];

    protected $casts = ['value' => 'array'];

    protected static function booted(): void
    {
        static::saved(fn () => SiteCache::flush());
        static::deleted(fn () => SiteCache::flush());
    }

    /** @return array<string, mixed> */
    public static function allAsArray(): array
    {
        return static::query()->pluck('value', 'key')->all();
    }

    public static function put(string $key, mixed $value): void
    {
        static::query()->updateOrCreate(['key' => $key], ['value' => $value]);
    }
}
