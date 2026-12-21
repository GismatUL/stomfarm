@extends('admin.layout')
@section('title', 'İdarə paneli')
@section('content')
<div class="top">
  <h1>İdarə paneli</h1>
  <a class="btn orange" href="{{ $frontend }}" target="_blank" rel="noopener">Saytı aç ↗</a>
</div>
<div class="grid" style="margin-bottom:24px">
  @foreach ($counts as $slug => $c)
    <a class="card" href="{{ route('admin.resource.index', $slug) }}" style="text-decoration:none;display:flex;flex-direction:column;gap:4px">
      <span style="font-family:Oswald,sans-serif;font-size:32px;color:#C9650B">{{ $c['count'] }}</span>
      <span style="font-weight:600;color:#13285E">{{ $c['title'] }}</span>
    </a>
  @endforeach
</div>
<div class="card">
  <h2 class="section-title">Son müraciətlər @if($unread)<span class="badge">{{ $unread }} yeni</span>@endif</h2>
  @forelse ($messages as $m)
    <a href="{{ route('admin.messages.show', $m) }}" style="display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid #E3E8F1;text-decoration:none">
      <span><strong>{{ $m->name }}</strong> @if($m->company)· {{ $m->company }}@endif<br><span class="muted">{{ \Illuminate\Support\Str::limit($m->message, 90) }}</span></span>
      <span class="muted" style="white-space:nowrap">{{ $m->created_at->format('d.m.Y H:i') }} @if(!$m->read_at)<span class="badge">yeni</span>@endif</span>
    </a>
  @empty
    <p class="muted" style="margin:0">Hələ müraciət yoxdur.</p>
  @endforelse
</div>
@endsection
