<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\AdminResources;
use App\Support\Media;
use App\Support\SiteCache;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\View\View;

/**
 * List / create / edit / delete for every resource in AdminResources.
 */
class ResourceController extends Controller
{
    public function index(string $resource): View
    {
        $res = AdminResources::get($resource);
        $model = $res['model'];
        [$col, $dir] = $res['order'] ?? ['sort', 'asc'];

        $items = $model::query()->orderBy($col, $dir)->orderBy('id')->get();

        return view('admin.resource.index', compact('res', 'items'));
    }

    public function create(string $resource): View
    {
        $res = AdminResources::get($resource);
        $item = new $res['model'];
        $item->is_active = true;
        $item->sort = (int) $res['model']::max('sort') + 10;

        return view('admin.resource.form', ['res' => $res, 'item' => $item, 'parents' => $this->parents($res, $item)]);
    }

    public function store(Request $request, string $resource): RedirectResponse
    {
        $res = AdminResources::get($resource);
        $item = new $res['model'];
        $this->fill($request, $res, $item);
        $item->save();

        return redirect()->route('admin.resource.edit', [$resource, $item->id])->with('ok', 'Yadda saxlanıldı.');
    }

    public function edit(string $resource, int $id): View
    {
        $res = AdminResources::get($resource);
        $item = $res['model']::findOrFail($id);
        if (isset($res['attachments'])) {
            $item->load($res['attachments']['relation']);
        }

        return view('admin.resource.form', ['res' => $res, 'item' => $item, 'parents' => $this->parents($res, $item)]);
    }

    public function update(Request $request, string $resource, int $id): RedirectResponse
    {
        $res = AdminResources::get($resource);
        $item = $res['model']::findOrFail($id);
        $this->fill($request, $res, $item);
        $item->save();

        return back()->with('ok', 'Yadda saxlanıldı.');
    }

    public function destroy(string $resource, int $id): RedirectResponse
    {
        $res = AdminResources::get($resource);
        $item = $res['model']::findOrFail($id);

        foreach ($res['fields'] as $field) {
            if (in_array($field['type'], ['image', 'file'], true)) {
                Media::delete($item->{$field['name']});
            }
        }
        if (isset($res['attachments'])) {
            foreach ($item->{$res['attachments']['relation']} as $att) {
                Media::delete($att->{$res['attachments']['file']});
                $att->delete();
            }
        }
        $item->delete();

        return redirect()->route('admin.resource.index', $resource)->with('ok', 'Silindi.');
    }

    public function addAttachments(Request $request, string $resource, int $id): RedirectResponse
    {
        $res = AdminResources::get($resource);
        abort_unless(isset($res['attachments']), 404);
        $cfg = $res['attachments'];
        $item = $res['model']::findOrFail($id);

        $request->validate([
            'files' => 'required|array|max:30',
            'files.*' => 'required|'.$cfg['rules'],
            'title' => 'nullable|string|max:255',
        ], [], ['files' => 'fayllar', 'files.*' => 'fayl']);

        $sort = (int) $item->{$cfg['relation']}()->max('sort');
        foreach ($request->file('files') as $file) {
            $sort += 10;
            $cfg['model']::create([
                $cfg['foreign'] => $item->id,
                $cfg['file'] => Media::store($file, $cfg['folder']),
                'title' => $request->input('title') ?: pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME),
                'sort' => $sort,
            ]);
        }

        return back()->with('ok', 'Fayllar əlavə olundu.');
    }

    public function deleteAttachment(string $resource, int $id, int $attachment): RedirectResponse
    {
        $res = AdminResources::get($resource);
        abort_unless(isset($res['attachments']), 404);
        $cfg = $res['attachments'];

        $att = $cfg['model']::where($cfg['foreign'], $id)->findOrFail($attachment);
        Media::delete($att->{$cfg['file']});
        $att->delete();

        return back()->with('ok', 'Fayl silindi.');
    }

    /** Validates the request and copies it into the model (uploads included). */
    private function fill(Request $request, array $res, Model $item): void
    {
        $locales = config('site.locales');
        $rules = [];
        $names = [];

        foreach ($res['fields'] as $f) {
            $name = $f['name'];
            $req = ! empty($f['required']);
            $names[$name] = $f['label'];

            switch ($f['type']) {
                case 't-text':
                case 't-textarea':
                    $max = $f['type'] === 't-text' ? 255 : 20000;
                    $rules[$name] = 'array';
                    foreach ($locales as $i => $loc) {
                        $rules["$name.$loc"] = ($req && $i === 0 ? 'required' : 'nullable')."|string|max:$max";
                        $names["$name.$loc"] = $f['label'].' ('.strtoupper($loc).')';
                    }
                    break;
                case 'image':
                    $rules[$name] = ($req && ! $item->{$name} ? 'required' : 'nullable').'|image|max:8192';
                    break;
                case 'file':
                    $rules[$name] = ($req && ! $item->{$name} ? 'required' : 'nullable').'|file|'.($f['rules'] ?? 'max:20480');
                    break;
                case 'number':
                    $rules[$name] = ($req ? 'required' : 'nullable').'|integer|min:0|max:1000000';
                    break;
                case 'date':
                    $rules[$name] = ($req ? 'required' : 'nullable').'|date';
                    break;
                case 'url':
                    $rules[$name] = ($req ? 'required' : 'nullable').'|url|max:500';
                    break;
                case 'select':
                    $rules[$name] = ($req ? 'required' : 'nullable').'|in:'.implode(',', array_keys($f['options']));
                    break;
                case 'parent':
                    $rules[$name] = 'nullable|integer|exists:'.$item->getTable().',id';
                    break;
                case 'bool':
                    break;
                default:
                    $rules[$name] = ($req ? 'required' : 'nullable').'|string|max:'.($f['type'] === 'textarea' ? 20000 : 255);
            }
        }

        $data = $request->validate($rules, [], $names);

        foreach ($res['fields'] as $f) {
            $name = $f['name'];
            switch ($f['type']) {
                case 't-text':
                case 't-textarea':
                    $value = [];
                    foreach ($locales as $loc) {
                        $value[$loc] = trim((string) ($data[$name][$loc] ?? ''));
                    }
                    $item->{$name} = $value;
                    break;
                case 'image':
                case 'file':
                    if ($request->boolean("remove_$name")) {
                        Media::delete($item->{$name});
                        $item->{$name} = null;
                    }
                    if ($request->hasFile($name)) {
                        Media::delete($item->{$name});
                        $item->{$name} = Media::store($request->file($name), $res['slug']);
                    }
                    break;
                case 'bool':
                    $item->{$name} = $request->boolean($name);
                    break;
                case 'number':
                    $item->{$name} = (int) ($data[$name] ?? 0);
                    break;
                case 'parent':
                    $parent = $data[$name] ?? null;
                    $item->{$name} = $parent && (int) $parent !== (int) $item->id ? (int) $parent : null;
                    break;
                case 'slug':
                    $item->{$name} = $this->uniqueSlug($item, $name, $data[$name] ?? '', $item->{$f['from']} ?? null);
                    break;
                default:
                    $value = $data[$name] ?? null;
                    $item->{$name} = is_string($value) ? (trim($value) === '' ? null : trim($value)) : $value;
            }
        }

        SiteCache::flush();
    }

    private function uniqueSlug(Model $item, string $column, string $wanted, mixed $source): string
    {
        $base = Str::slug($wanted);
        if ($base === '' && is_array($source)) {
            $base = Str::slug((string) (reset($source) ?: ''));
        }
        if ($base === '') {
            $base = 'tedbir';
        }

        $slug = $base;
        $i = 2;
        while ($item->newQuery()->where($column, $slug)->where('id', '!=', $item->id ?? 0)->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }

    /** @return array<int, string> */
    private function parents(array $res, Model $item): array
    {
        foreach ($res['fields'] as $f) {
            if ($f['type'] === 'parent') {
                return $item->newQuery()->when($item->id, fn ($q) => $q->where('id', '!=', $item->id))
                    ->orderBy('sort')->get()
                    ->mapWithKeys(fn ($p) => [$p->id => method_exists($p, 'tr') ? (string) $p->tr('name', 'az') : (string) $p->id])
                    ->all();
            }
        }

        return [];
    }
}
