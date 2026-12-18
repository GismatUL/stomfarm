<?php

namespace App\Support;

use App\Models\Brand;
use App\Models\Catalog;
use App\Models\Certificate;
use App\Models\CompanyValue;
use App\Models\Event;
use App\Models\LocalPartner;
use App\Models\Region;
use App\Models\Service;
use App\Models\Setting;
use App\Models\Stat;
use App\Models\TeamMember;
use App\Models\TimelineItem;

/**
 * Everything the public site needs, in one language. Read by the Next.js frontend from GET /api/site/{locale}.
 */
class SitePayload
{
    public function __construct(private readonly string $locale)
    {
    }

    /** @return array<string, mixed> */
    public function build(): array
    {
        return [
            'locale' => $this->locale,
            'locales' => config('site.locales'),
            'settings' => $this->settings(),
            'stats' => $this->stats('main'),
            'logistics' => $this->stats('logistics'),
            'values' => $this->cards(CompanyValue::class),
            'services' => $this->cards(Service::class),
            'timeline' => TimelineItem::active()->ordered()->get()->map(fn ($i) => [
                'year' => $i->year,
                'title' => $i->tr('title', $this->locale),
                'text' => $i->tr('text', $this->locale),
            ])->values(),
            'brands' => Brand::active()->ordered()->with('documents')->get()->map(fn (Brand $b) => [
                'id' => $b->id,
                'name' => $b->name,
                'logo' => Media::url($b->logo),
                'status' => $b->status,
                'country' => $b->tr('country', $this->locale),
                'website' => $b->website,
                'description' => $b->tr('description', $this->locale),
                'since' => $b->since_year,
                'until' => $b->until_year,
                'documents' => $b->documents->map(fn ($d) => [
                    'title' => $d->title,
                    'url' => Media::url($d->file),
                    'is_image' => $this->isImage($d->file),
                ])->values(),
            ])->values(),
            'local_partners' => LocalPartner::active()->ordered()->get()->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'logo' => Media::url($p->logo),
                'website' => $p->website,
                'description' => $p->tr('description', $this->locale),
            ])->values(),
            'team' => TeamMember::active()->ordered()->get()->map(fn ($m) => [
                'id' => $m->id,
                'parent_id' => $m->parent_id,
                'name' => $m->tr('name', $this->locale),
                'position' => $m->tr('position', $this->locale),
                'bio' => $m->tr('bio', $this->locale),
                'photo' => Media::url($m->photo),
                'phone' => $m->phone,
                'email' => $m->email,
                'leadership' => (bool) $m->is_leadership,
            ])->values(),
            'certificates' => Certificate::active()->ordered()->get()->map(fn ($c) => [
                'id' => $c->id,
                'title' => $c->tr('title', $this->locale),
                'issuer' => $c->tr('issuer', $this->locale),
                'number' => $c->number,
                'issued_at' => $c->issued_at?->toDateString(),
                'expires_at' => $c->expires_at?->toDateString(),
                'image' => Media::url($c->image),
                'file' => Media::url($c->file),
            ])->values(),
            'events' => Event::active()->with('photos')
                ->orderByDesc('date_start')->orderBy('sort')->orderBy('id')->get()
                ->map(fn (Event $e) => [
                    'id' => $e->id,
                    'slug' => $e->slug,
                    'type' => $e->type,
                    'title' => $e->tr('title', $this->locale),
                    'summary' => $e->tr('summary', $this->locale),
                    'body' => $e->tr('body', $this->locale),
                    'location' => $e->tr('location', $this->locale),
                    'date_start' => $e->date_start?->toDateString(),
                    'date_end' => $e->date_end?->toDateString(),
                    'cover' => Media::url($e->cover ?: $e->photos->first()?->image),
                    'photos' => $e->photos->map(fn ($p) => [
                        'url' => Media::url($p->image),
                        'title' => $p->title,
                    ])->values(),
                ])->values(),
            'regions' => Region::active()->ordered()->get()->map(fn ($r) => [
                'id' => $r->id,
                'name' => $r->tr('name', $this->locale),
                'address' => $r->tr('address', $this->locale),
                'kind' => $r->kind,
                'lat' => $r->lat,
                'lng' => $r->lng,
                'phone' => $r->phone,
            ])->values(),
            'catalogs' => Catalog::active()->ordered()->get()->map(fn ($c) => [
                'id' => $c->id,
                'title' => $c->tr('title', $this->locale),
                'locale' => $c->locale,
                'url' => Media::url($c->file),
                'cover' => Media::url($c->cover),
            ])->values(),
        ];
    }

    /** @return array<string, mixed> */
    private function settings(): array
    {
        $raw = Setting::allAsArray();
        $out = [];

        foreach (SettingsSchema::fields() as $key => $field) {
            $value = $raw[$key] ?? null;
            $out[$key] = match ($field['type']) {
                'image', 'file' => Media::url(is_string($value) ? $value : null),
                't-text', 't-textarea' => $this->pick($value),
                't-lines' => $this->pickLines($value),
                'lines' => array_values(array_filter((array) $value, fn ($v) => is_string($v) && trim($v) !== '')),
                default => is_string($value) ? $value : ($value === null ? '' : (string) json_encode($value)),
            };
        }

        return $out;
    }

    private function pick(mixed $value): string
    {
        if (is_string($value)) {
            return $value;
        }
        if (! is_array($value)) {
            return '';
        }
        $default = config('site.locales')[0];
        foreach ([$this->locale, $default] as $try) {
            if (isset($value[$try]) && is_string($value[$try]) && trim($value[$try]) !== '') {
                return $value[$try];
            }
        }

        return '';
    }

    /** @return list<string> */
    private function pickLines(mixed $value): array
    {
        if (! is_array($value)) {
            return [];
        }
        $default = config('site.locales')[0];
        $lines = $value[$this->locale] ?? [];
        if (! is_array($lines) || count(array_filter($lines)) === 0) {
            $lines = $value[$default] ?? [];
        }

        return array_values(array_filter((array) $lines, fn ($l) => is_string($l) && trim($l) !== ''));
    }

    private function stats(string $group)
    {
        return Stat::active()->where('group', $group)->ordered()->get()->map(fn ($s) => [
            'icon' => $s->icon,
            'value' => $s->value,
            'label' => $s->tr('label', $this->locale),
        ])->values();
    }

    /** @param class-string<\App\Models\ContentModel> $model */
    private function cards(string $model)
    {
        return $model::active()->ordered()->get()->map(fn ($i) => [
            'icon' => $i->icon,
            'title' => $i->tr('title', $this->locale),
            'text' => $i->tr('text', $this->locale),
        ])->values();
    }

    private function isImage(?string $path): bool
    {
        return (bool) preg_match('/\.(jpe?g|png|webp|gif|avif)$/i', (string) $path);
    }
}
