<?php

namespace App\Support;

use App\Models\Brand;
use App\Models\BrandDocument;
use App\Models\Catalog;
use App\Models\Certificate;
use App\Models\CompanyValue;
use App\Models\Event;
use App\Models\EventPhoto;
use App\Models\LocalPartner;
use App\Models\Region;
use App\Models\Service;
use App\Models\Stat;
use App\Models\TeamMember;
use App\Models\TimelineItem;

/**
 * Every list the admin panel edits. One generic controller and one set of views serve them all.
 *
 * Field types: text, url, textarea, number, date, bool, select, parent, slug, image, file,
 *              t-text, t-textarea (one input per site language).
 * columns:     what the list page shows: field name => image | t | text | bool | select | date
 * attachments: a list of files that belongs to each row (brand documents, event photos).
 */
class AdminResources
{
    public const ICONS = [
        'shield' => 'Qalxan', 'award' => 'Medal', 'globe' => 'Qlobus', 'box' => 'Qutu', 'users' => 'İnsanlar',
        'trending' => 'Artım', 'cart' => 'Səbət', 'implant' => 'İmplant', 'chair' => 'Stomatoloji kreslo',
        'tooth' => 'Diş', 'bottle' => 'Flakon', 'wrench' => 'Açar', 'cap' => 'Təlim papağı', 'headset' => 'Qulaqlıq',
        'warehouse' => 'Anbar', 'pin' => 'Məkan', 'truck' => 'Maşın', 'clipboard' => 'Siyahı', 'calendar' => 'Təqvim',
        'support' => 'Dəstək',
    ];

    /** @return array<string, array<string, mixed>> */
    public static function all(): array
    {
        $sort = ['name' => 'sort', 'type' => 'number', 'label' => 'Sıra (kiçik rəqəm əvvəl)'];
        $active = ['name' => 'is_active', 'type' => 'bool', 'label' => 'Saytda göstər'];

        return [
            'team' => [
                'model' => TeamMember::class,
                'title' => 'Komanda',
                'singular' => 'Əməkdaş',
                'group' => 'Şirkət',
                'columns' => ['photo' => 'image', 'name' => 't', 'position' => 't', 'is_leadership' => 'bool', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'name', 'type' => 't-text', 'label' => 'Ad, soyad', 'required' => true],
                    ['name' => 'position', 'type' => 't-text', 'label' => 'Vəzifə / departament'],
                    ['name' => 'photo', 'type' => 'image', 'label' => 'Şəkil (kvadrat, ən azı 600×600)'],
                    ['name' => 'parent_id', 'type' => 'parent', 'label' => 'Kimə tabedir (struktur sxemi üçün)'],
                    ['name' => 'is_leadership', 'type' => 'bool', 'label' => 'Ana səhifədə rəhbərlikdə göstər'],
                    ['name' => 'phone', 'type' => 'text', 'label' => 'Telefon (istəyə görə)'],
                    ['name' => 'email', 'type' => 'text', 'label' => 'E-poçt (istəyə görə)'],
                    ['name' => 'bio', 'type' => 't-textarea', 'label' => 'Qısa məlumat'],
                    $sort, $active,
                ],
            ],
            'brands' => [
                'model' => Brand::class,
                'title' => 'Brendlər (nümayəndəliklər)',
                'singular' => 'Brend',
                'group' => 'Tərəfdaşlıq',
                'columns' => ['logo' => 'image', 'name' => 'text', 'status' => 'select', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'name', 'type' => 'text', 'label' => 'Brendin adı', 'required' => true],
                    ['name' => 'logo', 'type' => 'image', 'label' => 'Loqo'],
                    ['name' => 'status', 'type' => 'select', 'label' => 'Status', 'required' => true,
                        'options' => ['current' => 'Hazırda rəsmi nümayəndəsiyik', 'former' => 'Əvvəl nümayəndəsi olmuşuq']],
                    ['name' => 'since_year', 'type' => 'text', 'label' => 'Hansı ildən'],
                    ['name' => 'until_year', 'type' => 'text', 'label' => 'Hansı ilə qədər (keçmiş brendlər üçün)'],
                    ['name' => 'country', 'type' => 't-text', 'label' => 'Ölkə'],
                    ['name' => 'website', 'type' => 'url', 'label' => 'Rəsmi sayt'],
                    ['name' => 'description', 'type' => 't-textarea', 'label' => 'Qısa məlumat'],
                    $sort, $active,
                ],
                'attachments' => [
                    'relation' => 'documents', 'model' => BrandDocument::class, 'foreign' => 'brand_id',
                    'file' => 'file', 'label' => 'Nümayəndəlik sənədləri (PDF və ya şəkil)',
                    'accept' => '.pdf,image/*', 'rules' => 'file|mimes:pdf,jpg,jpeg,png,webp|max:20480', 'folder' => 'brands/docs',
                ],
            ],
            'local-partners' => [
                'model' => LocalPartner::class,
                'title' => 'Daxili tərəfdaşlar',
                'singular' => 'Tərəfdaş',
                'group' => 'Tərəfdaşlıq',
                'columns' => ['logo' => 'image', 'name' => 'text', 'website' => 'text', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'name', 'type' => 'text', 'label' => 'Şirkətin adı', 'required' => true],
                    ['name' => 'logo', 'type' => 'image', 'label' => 'Loqo'],
                    ['name' => 'website', 'type' => 'url', 'label' => 'Sayt'],
                    ['name' => 'description', 'type' => 't-textarea', 'label' => 'Qısa məlumat'],
                    $sort, $active,
                ],
            ],
            'certificates' => [
                'model' => Certificate::class,
                'title' => 'Sertifikatlar',
                'singular' => 'Sertifikat',
                'group' => 'Tərəfdaşlıq',
                'columns' => ['image' => 'image', 'title' => 't', 'number' => 'text', 'issued_at' => 'date', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'title', 'type' => 't-text', 'label' => 'Adı', 'required' => true],
                    ['name' => 'issuer', 'type' => 't-text', 'label' => 'Verən qurum (məs. Səhiyyə Nazirliyi)'],
                    ['name' => 'number', 'type' => 'text', 'label' => 'Nömrəsi'],
                    ['name' => 'issued_at', 'type' => 'date', 'label' => 'Verilmə tarixi'],
                    ['name' => 'expires_at', 'type' => 'date', 'label' => 'Etibarlıdır (tarixədək)'],
                    ['name' => 'image', 'type' => 'image', 'label' => 'Şəkli (önizləmə)'],
                    ['name' => 'file', 'type' => 'file', 'label' => 'PDF faylı', 'accept' => '.pdf', 'rules' => 'mimes:pdf|max:20480'],
                    $sort, $active,
                ],
            ],
            'events' => [
                'model' => Event::class,
                'title' => 'Tədbirlər (konfrans, sərgi)',
                'singular' => 'Tədbir',
                'group' => 'Şirkət',
                'order' => ['date_start', 'desc'],
                'columns' => ['cover' => 'image', 'title' => 't', 'type' => 'select', 'date_start' => 'date', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'title', 'type' => 't-text', 'label' => 'Adı', 'required' => true],
                    ['name' => 'type', 'type' => 'select', 'label' => 'Növü', 'required' => true,
                        'options' => ['exhibition' => 'Sərgi', 'conference' => 'Konfrans', 'seminar' => 'Seminar', 'other' => 'Digər']],
                    ['name' => 'slug', 'type' => 'slug', 'label' => 'Linkdə görünən ad (boş qoysanız avtomatik)', 'from' => 'title'],
                    ['name' => 'date_start', 'type' => 'date', 'label' => 'Başlama tarixi'],
                    ['name' => 'date_end', 'type' => 'date', 'label' => 'Bitmə tarixi'],
                    ['name' => 'location', 'type' => 't-text', 'label' => 'Yer (şəhər, ölkə)'],
                    ['name' => 'cover', 'type' => 'image', 'label' => 'Əsas şəkil (boşdursa qalereyanın birincisi)'],
                    ['name' => 'summary', 'type' => 't-textarea', 'label' => 'Qısa mətn'],
                    ['name' => 'body', 'type' => 't-textarea', 'label' => 'Ətraflı mətn'],
                    $sort, $active,
                ],
                'attachments' => [
                    'relation' => 'photos', 'model' => EventPhoto::class, 'foreign' => 'event_id',
                    'file' => 'image', 'label' => 'Qalereya şəkilləri (bir neçəsini birdən seçə bilərsiniz)',
                    'accept' => 'image/*', 'rules' => 'image|max:8192', 'folder' => 'events',
                ],
            ],
            'timeline' => [
                'model' => TimelineItem::class,
                'title' => 'İnkişaf yolumuz',
                'singular' => 'Mərhələ',
                'group' => 'Məzmun',
                'columns' => ['year' => 'text', 'title' => 't', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'year', 'type' => 'text', 'label' => 'İl (istəyə görə)'],
                    ['name' => 'title', 'type' => 't-text', 'label' => 'Başlıq', 'required' => true],
                    ['name' => 'text', 'type' => 't-textarea', 'label' => 'Mətn'],
                    $sort, $active,
                ],
            ],
            'services' => [
                'model' => Service::class,
                'title' => 'Fəaliyyət istiqamətləri',
                'singular' => 'İstiqamət',
                'group' => 'Məzmun',
                'columns' => ['title' => 't', 'icon' => 'select', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'title', 'type' => 't-text', 'label' => 'Başlıq', 'required' => true],
                    ['name' => 'text', 'type' => 't-textarea', 'label' => 'Mətn'],
                    ['name' => 'icon', 'type' => 'select', 'label' => 'İkon', 'options' => self::ICONS],
                    $sort, $active,
                ],
            ],
            'values' => [
                'model' => CompanyValue::class,
                'title' => 'Korporativ gücümüz',
                'singular' => 'Dəyər',
                'group' => 'Məzmun',
                'columns' => ['title' => 't', 'icon' => 'select', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'title', 'type' => 't-text', 'label' => 'Başlıq', 'required' => true],
                    ['name' => 'text', 'type' => 't-textarea', 'label' => 'Mətn'],
                    ['name' => 'icon', 'type' => 'select', 'label' => 'İkon', 'options' => self::ICONS],
                    $sort, $active,
                ],
            ],
            'stats' => [
                'model' => Stat::class,
                'title' => 'Rəqəmlər',
                'singular' => 'Rəqəm',
                'group' => 'Məzmun',
                'columns' => ['value' => 'text', 'label' => 't', 'group' => 'select', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'value', 'type' => 'text', 'label' => 'Rəqəm (məs. 1000+)'],
                    ['name' => 'label', 'type' => 't-text', 'label' => 'İzah', 'required' => true],
                    ['name' => 'group', 'type' => 'select', 'label' => 'Harada göstərilsin', 'required' => true,
                        'options' => ['main' => 'Ana səhifə zolağı', 'logistics' => 'Anbar və logistika bölməsi']],
                    ['name' => 'icon', 'type' => 'select', 'label' => 'İkon', 'options' => self::ICONS],
                    $sort, $active,
                ],
            ],
            'regions' => [
                'model' => Region::class,
                'title' => 'Satış şəbəkəsi (şəhərlər)',
                'singular' => 'Şəhər / region',
                'group' => 'Məzmun',
                'columns' => ['name' => 't', 'kind' => 'select', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'name', 'type' => 't-text', 'label' => 'Şəhər / region', 'required' => true],
                    ['name' => 'kind', 'type' => 'select', 'label' => 'Növü', 'required' => true,
                        'options' => ['hq' => 'Baş ofis', 'warehouse' => 'Anbar', 'region' => 'Fəaliyyət bölgəsi']],
                    ['name' => 'address', 'type' => 't-text', 'label' => 'Ünvan / qeyd'],
                    ['name' => 'phone', 'type' => 'text', 'label' => 'Telefon'],
                    ['name' => 'lat', 'type' => 'text', 'label' => 'Enlik (lat)'],
                    ['name' => 'lng', 'type' => 'text', 'label' => 'Uzunluq (lng)'],
                    $sort, $active,
                ],
            ],
            'catalogs' => [
                'model' => Catalog::class,
                'title' => 'Kataloq (PDF)',
                'singular' => 'Kataloq',
                'group' => 'Şirkət',
                'columns' => ['cover' => 'image', 'title' => 't', 'locale' => 'select', 'is_active' => 'bool'],
                'fields' => [
                    ['name' => 'title', 'type' => 't-text', 'label' => 'Adı', 'required' => true],
                    ['name' => 'locale', 'type' => 'select', 'label' => 'Kataloqun dili',
                        'options' => ['az' => 'Azərbaycanca', 'en' => 'English', 'ru' => 'Русский']],
                    ['name' => 'file', 'type' => 'file', 'label' => 'PDF faylı', 'required' => true, 'accept' => '.pdf', 'rules' => 'mimes:pdf|max:51200'],
                    ['name' => 'cover', 'type' => 'image', 'label' => 'Üz qabığı şəkli'],
                    $sort, $active,
                ],
            ],
        ];
    }

    /** @return array<string, mixed> */
    public static function get(string $slug): array
    {
        $all = static::all();
        abort_unless(isset($all[$slug]), 404);

        return $all[$slug] + ['slug' => $slug];
    }
}
