<?php

namespace App\Support;

/**
 * Fields on the admin "Ümumi məlumatlar" page. Types:
 *  text / url      — one line
 *  textarea        — several lines
 *  t-text          — one line per language
 *  t-textarea      — paragraph per language
 *  t-lines         — list per language (one item per line)
 *  lines           — list (one item per line), e.g. phone numbers
 *  image / file    — upload
 */
class SettingsSchema
{
    /** @return array<string, array{type: string, label: string, group: string, help?: string}> */
    public static function fields(): array
    {
        return [
            'company_name' => ['type' => 'text', 'label' => 'Şirkətin adı', 'group' => 'Şirkət'],
            'legal_name' => ['type' => 'text', 'label' => 'Hüquqi adı', 'group' => 'Şirkət'],
            'founded_year' => ['type' => 'text', 'label' => 'Fəaliyyətə başladığı il', 'group' => 'Şirkət'],
            'brand_year' => ['type' => 'text', 'label' => 'StomFarm adı ilə ilk il', 'group' => 'Şirkət'],
            'logo' => ['type' => 'image', 'label' => 'Loqo (tam)', 'group' => 'Şirkət'],
            'logo_mark' => ['type' => 'image', 'label' => 'Loqo (nişan)', 'group' => 'Şirkət'],

            'hero_title' => ['type' => 't-text', 'label' => 'Ana səhifə başlığı', 'group' => 'Ana səhifə'],
            'hero_text' => ['type' => 't-textarea', 'label' => 'Ana səhifə mətni', 'group' => 'Ana səhifə'],
            'slogan' => ['type' => 't-text', 'label' => 'Şüar', 'group' => 'Ana səhifə'],
            'hero_image' => ['type' => 'image', 'label' => 'Ana səhifə şəkli', 'group' => 'Ana səhifə'],

            'about_text' => ['type' => 't-lines', 'label' => 'Haqqımızda (hər sətir bir abzas)', 'group' => 'Haqqımızda'],
            'mission' => ['type' => 't-textarea', 'label' => 'Məqsədimiz', 'group' => 'Haqqımızda'],
            'about_image' => ['type' => 'image', 'label' => 'Ofis şəkli', 'group' => 'Haqqımızda'],
            'logistics_text' => ['type' => 't-textarea', 'label' => 'Anbar və logistika mətni', 'group' => 'Haqqımızda'],
            'warehouse_image' => ['type' => 'image', 'label' => 'Anbar şəkli 1', 'group' => 'Haqqımızda'],
            'warehouse_image_2' => ['type' => 'image', 'label' => 'Anbar şəkli 2', 'group' => 'Haqqımızda'],

            'address' => ['type' => 't-text', 'label' => 'Faktiki ünvan', 'group' => 'Əlaqə'],
            'working_hours' => ['type' => 't-text', 'label' => 'İş saatları', 'group' => 'Əlaqə'],
            'phones' => ['type' => 'lines', 'label' => 'Telefon nömrələri (hər sətirdə bir)', 'group' => 'Əlaqə'],
            'emails' => ['type' => 'lines', 'label' => 'E-poçt ünvanları (hər sətirdə bir)', 'group' => 'Əlaqə'],
            'map_query' => ['type' => 'text', 'label' => 'Google Maps axtarışı (ünvan və ya ad)', 'group' => 'Əlaqə',
                'help' => 'Xəritədə dəqiq yer üçün koordinatları doldurun; boşdursa bu mətnlə axtarılır.'],
            'map_lat' => ['type' => 'text', 'label' => 'Xəritə: enlik (lat)', 'group' => 'Əlaqə'],
            'map_lng' => ['type' => 'text', 'label' => 'Xəritə: uzunluq (lng)', 'group' => 'Əlaqə'],
            'marketplace_url' => ['type' => 'url', 'label' => 'Dentalshop Marketplace linki', 'group' => 'Əlaqə'],

            'social_instagram' => ['type' => 'url', 'label' => 'Instagram', 'group' => 'Sosial şəbəkələr'],
            'social_facebook' => ['type' => 'url', 'label' => 'Facebook', 'group' => 'Sosial şəbəkələr'],
            'social_tiktok' => ['type' => 'url', 'label' => 'TikTok', 'group' => 'Sosial şəbəkələr'],
            'social_linkedin' => ['type' => 'url', 'label' => 'LinkedIn', 'group' => 'Sosial şəbəkələr'],
            'social_youtube' => ['type' => 'url', 'label' => 'YouTube', 'group' => 'Sosial şəbəkələr'],
            'social_whatsapp' => ['type' => 'url', 'label' => 'WhatsApp (https://wa.me/994...)', 'group' => 'Sosial şəbəkələr'],
        ];
    }
}
