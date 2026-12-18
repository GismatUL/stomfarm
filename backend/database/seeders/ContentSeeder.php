<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Catalog;
use App\Models\CompanyValue;
use App\Models\Region;
use App\Models\Service;
use App\Models\Setting;
use App\Models\Stat;
use App\Models\TeamMember;
use App\Models\TimelineItem;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

/**
 * Fills the site with the content of the StomFarm brochure (database/seeders/data/content.json)
 * and copies its pictures and PDFs to storage/app/public. Runs only on an empty site, so it never
 * overwrites what was edited in the admin panel (to start again: php artisan migrate:fresh --seed).
 */
class ContentSeeder extends Seeder
{
    public function run(): void
    {
        if (Setting::query()->exists() || TeamMember::query()->exists()) {
            $this->command?->warn('Site content already exists — ContentSeeder skipped.');

            return;
        }

        $data = json_decode(file_get_contents(__DIR__.'/data/content.json'), true, flags: JSON_THROW_ON_ERROR);

        foreach ($data['settings'] as $key => $value) {
            if (in_array($key, ['logo', 'logo_mark', 'hero_image', 'about_image', 'warehouse_image', 'warehouse_image_2'], true)) {
                $value = $this->asset($value);
            }
            Setting::put($key, $value);
        }

        $sort = 0;
        foreach ($data['stats'] as $s) {
            Stat::create(['group' => 'main', 'value' => $s['value'], 'label' => $s['label'], 'sort' => $sort += 10]);
        }
        foreach ($data['logistics'] as $s) {
            Stat::create(['group' => 'logistics', 'icon' => $s['icon'], 'value' => $s['value'], 'label' => $s['title'], 'sort' => $sort += 10]);
        }

        $sort = 0;
        foreach ($data['values'] as $v) {
            CompanyValue::create($v + ['sort' => $sort += 10]);
        }

        $sort = 0;
        foreach ($data['services'] as $v) {
            Service::create($v + ['sort' => $sort += 10]);
        }

        $sort = 0;
        foreach ($data['timeline'] as $v) {
            TimelineItem::create(['year' => $v['year'] ?: null, 'title' => $v['title'], 'text' => $v['text'], 'sort' => $sort += 10]);
        }

        $sort = 0;
        foreach ($data['regions'] as $r) {
            Region::create($r + ['sort' => $sort += 10]);
        }

        $sort = 0;
        foreach ($data['brands'] as $b) {
            Brand::create([
                'name' => $b['name'],
                'logo' => $this->asset($b['logo']),
                'status' => $b['status'],
                'sort' => $sort += 10,
            ]);
        }

        $ids = [];
        $sort = 0;
        foreach ($data['team'] as $m) {
            $member = TeamMember::create([
                'parent_id' => $m['parent'] ? ($ids[$m['parent']] ?? null) : null,
                'name' => $m['name'],
                'position' => $m['position'],
                'photo' => $this->asset($m['photo']),
                'is_leadership' => $m['leadership'],
                'sort' => $sort += 10,
            ]);
            $ids[$m['key']] = $member->id;
        }

        $sort = 0;
        foreach ($data['catalogs'] as $c) {
            Catalog::create([
                'title' => $c['title'],
                'locale' => $c['locale'],
                'file' => $this->asset($c['file']),
                'cover' => $this->asset($c['cover']),
                'sort' => $sort += 10,
            ]);
        }

        $this->command?->info('Brochure content imported.');
    }

    /** Copies a file from database/seeders/assets to the public disk and returns its stored path. */
    private function asset(?string $relative): ?string
    {
        if (! $relative) {
            return null;
        }
        $source = __DIR__.'/assets/'.$relative;
        if (! is_file($source)) {
            $this->command?->warn("Missing seed file: $relative");

            return null;
        }
        $target = 'seed/'.$relative;
        if (! Storage::disk('public')->exists($target)) {
            Storage::disk('public')->put($target, file_get_contents($source));
        }

        return $target;
    }
}
