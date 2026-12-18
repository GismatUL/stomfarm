<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\SiteCache;
use App\Support\SitePayload;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;

class SiteController extends Controller
{
    public function show(string $locale): JsonResponse
    {
        abort_unless(in_array($locale, config('site.locales'), true), 404);

        $payload = Cache::remember(
            SiteCache::key($locale),
            config('site.cache_ttl'),
            fn () => json_decode(json_encode((new SitePayload($locale))->build()), true)
        );

        return response()->json($payload)->header('Cache-Control', 'public, max-age=60');
    }
}
