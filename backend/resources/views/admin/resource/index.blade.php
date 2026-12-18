@extends('admin.layout')
@section('title', $res['title'])
@section('content')
@php
    $fieldsByName = collect($res['fields'])->keyBy('name');
@endphp
<div class="top">
  <h1>{{ $res['title'] }}</h1>
  <a class="btn orange" href="{{ route('admin.resource.create', $res['slug']) }}">+ Yeni {{ mb_strtolower($res['singular']) }}</a>
</div>
<div class="card" style="padding:8px 16px;overflow-x:auto">
  <table>
    <thead>
      <tr>
        @foreach ($res['columns'] as $col => $kind)
          <th>{{ $kind === 'image' ? '' : ($fieldsByName[$col]['label'] ?? $col) }}</th>
        @endforeach
        <th>Sıra</th><th></th>
      </tr>
    </thead>
    <tbody>
    @forelse ($items as $item)
      <tr>
        @foreach ($res['columns'] as $col => $kind)
          <td>
            @switch($kind)
              @case('image')
                @if($item->{$col})<img class="thumb" src="{{ \App\Support\Media::url($item->{$col}) }}" alt="">@else<span class="thumb" style="display:inline-block"></span>@endif
                @break
              @case('t')
                {{ $item->tr($col, 'az') }}
                @break
              @case('bool')
                @if($col === 'is_active')
                  <span class="pill {{ $item->{$col} ? 'on' : 'off' }}">{{ $item->{$col} ? 'Görünür' : 'Gizli' }}</span>
                @else
                  {{ $item->{$col} ? 'Bəli' : '' }}
                @endif
                @break
              @case('select')
                <span class="pill">{{ $fieldsByName[$col]['options'][$item->{$col}] ?? $item->{$col} }}</span>
                @break
              @case('date')
                {{ $item->{$col}?->format('d.m.Y') }}
                @break
              @default
                {{ $item->{$col} }}
            @endswitch
          </td>
        @endforeach
        <td class="muted">{{ $item->sort }}</td>
        <td style="text-align:right;white-space:nowrap"><a class="btn sm alt" href="{{ route('admin.resource.edit', [$res['slug'], $item->id]) }}">Redaktə</a></td>
      </tr>
    @empty
      <tr><td colspan="{{ count($res['columns']) + 2 }}" class="muted" style="padding:28px 10px">Hələ heç nə yoxdur. «+ Yeni {{ mb_strtolower($res['singular']) }}» düyməsi ilə əlavə edin.</td></tr>
    @endforelse
    </tbody>
  </table>
</div>
@endsection
