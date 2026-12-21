@extends('admin.layout')
@section('title', 'Ümumi məlumatlar')
@section('content')
@php $locales = config('site.locales'); @endphp
<div class="top"><h1>Ümumi məlumatlar</h1></div>
<form method="post" enctype="multipart/form-data" action="{{ route('admin.settings.update') }}" style="max-width:980px;display:flex;flex-direction:column;gap:20px">
  @csrf
  @foreach ($groups as $group => $fields)
    <div class="card">
      <h2 class="section-title">{{ $group }}</h2>
      @foreach ($fields as $key => $f)
        @php
          $value = $values[$key] ?? null;
          $def = $f + ['name' => $key];
          if ($f['type'] === 't-lines') {
              $def['type'] = 't-textarea';
              $value = collect($locales)->mapWithKeys(fn ($l) => [$l => implode("\n", (array) (is_array($value) ? ($value[$l] ?? []) : []))])->all();
          } elseif ($f['type'] === 'lines') {
              $def['type'] = 'textarea';
              $value = implode("\n", (array) $value);
          } elseif ($f['type'] === 'url') {
              $def['type'] = 'url';
          }
        @endphp
        @include('admin.partials.field', ['f' => $def, 'value' => $value, 'locales' => $locales, 'parents' => []])
      @endforeach
    </div>
  @endforeach
  <div><button class="btn" type="submit">Yadda saxla</button></div>
</form>
@endsection
