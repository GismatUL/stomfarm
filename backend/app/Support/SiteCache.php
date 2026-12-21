<?php

namespace App\Support;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class SiteCache
{
    private static bool $flushed = false;

    public static function key(string $locale): string
    {
        return 'site_payload_'.$locale;
    }

    /** Clears the API cache and (once per request) asks the Next.js site to rebuild its pages. */
    public static function flush(): void
    {
        foreach (config('site.locales') as $locale) {
            Cache::forget(self::key($locale));
        }

        if (self::$flushed) {
            return;
        }
        self::$flushed = true;

        $url = config('site.revalidate_url');
        $secret = config('site.revalidate_secret');
        if (! $url || ! $secret || app()->runningInConsole()) {
            return;
        }

        app()->terminating(function () use ($url, $secret) {
            try {
                Http::timeout(5)->post($url, ['secret' => $secret]);
            } catch (\Throwable $e) {
                Log::warning('Next.js revalidate failed: '.$e->getMessage());
            }
        });
    }
}
