<?php

namespace App\Models\Concerns;

/**
 * Columns listed in $translatable hold {"az": "...", "en": "...", "ru": "..."}.
 */
trait HasTranslations
{
    public function initializeHasTranslations(): void
    {
        foreach ($this->translatable ?? [] as $attribute) {
            $this->casts[$attribute] = 'array';
        }
    }

    public function isTranslatable(string $attribute): bool
    {
        return in_array($attribute, $this->translatable ?? [], true);
    }

    /** Text in $locale; falls back to the default language, then to any filled language. */
    public function tr(string $attribute, ?string $locale = null): ?string
    {
        $value = $this->getAttribute($attribute);
        if (! is_array($value)) {
            return $value === null ? null : (string) $value;
        }

        $locale ??= app()->getLocale();
        $default = config('site.locales')[0] ?? 'az';

        foreach ([$locale, $default] as $try) {
            if (isset($value[$try]) && trim((string) $value[$try]) !== '') {
                return (string) $value[$try];
            }
        }

        foreach ($value as $text) {
            if (is_string($text) && trim($text) !== '') {
                return $text;
            }
        }

        return null;
    }
}
