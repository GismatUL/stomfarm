@extends('admin.layout')
@section('title', $res['singular'])
@section('content')
@php $locales = config('site.locales'); @endphp
<div class="top">
  <h1>{{ $item->exists ? $res['singular'].': redaktə' : 'Yeni '.mb_strtolower($res['singular']) }}</h1>
  <a class="btn alt" href="{{ route('admin.resource.index', $res['slug']) }}">← {{ $res['title'] }}</a>
</div>

<form class="card" method="post" enctype="multipart/form-data"
      action="{{ $item->exists ? route('admin.resource.update', [$res['slug'], $item->id]) : route('admin.resource.store', $res['slug']) }}"
      style="max-width:980px">
  @csrf
  @if($item->exists) @method('PUT') @endif
  @foreach ($res['fields'] as $f)
    @include('admin.partials.field', ['f' => $f, 'value' => $item->{$f['name']}, 'locales' => $locales, 'parents' => $parents])
  @endforeach
  <p class="help muted" style="margin:0 0 18px">AZ sahəsi əsasdır. EN və RU boş qalsa, saytın o dilində AZ mətni göstərilir.</p>
  <button class="btn" type="submit">Yadda saxla</button>
</form>

@if ($item->exists && isset($res['attachments']))
  @php $cfg = $res['attachments']; $list = $item->{$cfg['relation']}; @endphp
  <div class="card" style="max-width:980px;margin-top:20px">
    <h2 class="section-title">{{ $cfg['label'] }}</h2>
    @if ($list->count())
      <div class="att" style="margin-bottom:18px">
        @foreach ($list as $att)
          @php $url = \App\Support\Media::url($att->{$cfg['file']}); $isImg = preg_match('/\.(jpe?g|png|webp|gif|avif)$/i', $att->{$cfg['file']}); @endphp
          <div class="item">
            <a href="{{ $url }}" target="_blank" rel="noopener">
              @if($isImg)<img src="{{ $url }}" alt="">@else<div class="doc">PDF</div>@endif
            </a>
            <span>{{ $att->title }}</span>
            <form method="post" action="{{ route('admin.resource.attachments.destroy', [$res['slug'], $item->id, $att->id]) }}" onsubmit="return confirm('Fayl silinsin?')">
              @csrf @method('DELETE')
              <button class="btn sm danger" type="submit">Sil</button>
            </form>
          </div>
        @endforeach
      </div>
    @endif
    <form method="post" enctype="multipart/form-data" action="{{ route('admin.resource.attachments.store', [$res['slug'], $item->id]) }}" style="display:flex;flex-wrap:wrap;gap:12px;align-items:end">
      @csrf
      <div class="field" style="margin:0;flex:1 1 260px"><label for="att_files">Fayl(lar)</label><input id="att_files" type="file" name="files[]" multiple accept="{{ $cfg['accept'] }}" required></div>
      <div class="field" style="margin:0;flex:1 1 220px"><label for="att_title">Başlıq (istəyə görə)</label><input id="att_title" type="text" name="title"></div>
      <button class="btn" type="submit">Əlavə et</button>
    </form>
  </div>
@endif

@if ($item->exists)
  <form method="post" action="{{ route('admin.resource.destroy', [$res['slug'], $item->id]) }}" style="margin-top:20px" onsubmit="return confirm('Bu qeyd və faylları silinsin? Geri qaytarmaq olmur.')">
    @csrf @method('DELETE')
    <button class="btn danger" type="submit">Bu {{ mb_strtolower($res['singular']) }} silinsin</button>
    <span class="muted" style="font-size:13px;margin-left:8px">Sadəcə gizlətmək üçün «Saytda göstər» işarəsini götürün.</span>
  </form>
@endif
@endsection
