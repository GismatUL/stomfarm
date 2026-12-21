<?php

return [
    // Languages of the public site; the first one is the default.
    'locales' => ['az', 'en', 'ru'],

    'locale_names' => ['az' => 'Azərbaycan', 'en' => 'English', 'ru' => 'Русский'],

    // How long the public API answer is cached (seconds). Any admin save clears it.
    'cache_ttl' => (int) env('SITE_CACHE_TTL', 600),

    'frontend_url' => env('FRONTEND_URL', 'http://localhost:3000'),
    'revalidate_url' => env('FRONTEND_REVALIDATE_URL'),
    'revalidate_secret' => env('FRONTEND_REVALIDATE_SECRET'),

    'admin_email' => env('ADMIN_EMAIL', 'admin@stomfarm.az'),
    'admin_password' => env('ADMIN_PASSWORD'),
];
