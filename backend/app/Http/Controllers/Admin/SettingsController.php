<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Media;
use App\Support\SettingsSchema;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class SettingsController extends Controller
{
    public function edit(): View
    {
        $groups = [];
        foreach (SettingsSchema::fields() as $key => $field) {
            $groups[$field['group']][$key] = $field;
        }

        return view('admin.settings', ['groups' => $groups, 'values' => Setting::allAsArray()]);
    }

    public function update(Request $request): RedirectResponse
    {
        $locales = config('site.locales');
        $rules = [];
        foreach (SettingsSchema::fields() as $key => $f) {
            $rules[$key] = match ($f['type']) {
                'image' => 'nullable|image|max:8192',
                'file' => 'nullable|file|max:51200',
                'url' => 'nullable|url|max:500',
                't-text', 't-textarea', 't-lines' => 'nullable|array',
                'lines', 'textarea' => 'nullable|string|max:5000',
                default => 'nullable|string|max:500',
            };
            if (str_starts_with($f['type'], 't-')) {
                foreach ($locales as $loc) {
                    $rules["$key.$loc"] = 'nullable|string|max:20000';
                }
            }
        }
        $data = $request->validate($rules);
        $current = Setting::allAsArray();

        foreach (SettingsSchema::fields() as $key => $f) {
            switch ($f['type']) {
                case 'image':
                case 'file':
                    if ($request->boolean("remove_$key")) {
                        Media::delete($current[$key] ?? null);
                        Setting::put($key, null);
                    }
                    if ($request->hasFile($key)) {
                        Media::delete($current[$key] ?? null);
                        Setting::put($key, Media::store($request->file($key), 'settings'));
                    }
                    break;
                case 't-text':
                case 't-textarea':
                    $v = [];
                    foreach ($locales as $loc) {
                        $v[$loc] = trim((string) ($data[$key][$loc] ?? ''));
                    }
                    Setting::put($key, $v);
                    break;
                case 't-lines':
                    $v = [];
                    foreach ($locales as $loc) {
                        $v[$loc] = self::lines($data[$key][$loc] ?? '');
                    }
                    Setting::put($key, $v);
                    break;
                case 'lines':
                    Setting::put($key, self::lines($data[$key] ?? ''));
                    break;
                default:
                    Setting::put($key, trim((string) ($data[$key] ?? '')));
            }
        }

        return back()->with('ok', 'Məlumatlar yadda saxlanıldı.');
    }

    /** @return list<string> */
    private static function lines(?string $text): array
    {
        return array_values(array_filter(array_map('trim', preg_split('/\r\n|\r|\n/', (string) $text)), fn ($l) => $l !== ''));
    }
}
