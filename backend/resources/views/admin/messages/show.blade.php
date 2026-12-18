@extends('admin.layout')
@section('title', 'Müraciət')
@section('content')
<div class="top">
  <h1>Müraciət</h1>
  <a class="btn alt" href="{{ route('admin.messages.index') }}">← Siyahı</a>
</div>
<div class="card" style="max-width:760px;display:flex;flex-direction:column;gap:12px">
  <div><span class="muted">Tarix:</span> {{ $message->created_at->format('d.m.Y H:i') }} · <span class="muted">Dil:</span> {{ strtoupper($message->locale ?? '—') }}</div>
  <div><span class="muted">Ad:</span> <strong>{{ $message->name }}</strong></div>
  @if($message->company)<div><span class="muted">Şirkət / klinika:</span> {{ $message->company }}</div>@endif
  @if($message->phone)<div><span class="muted">Telefon:</span> <a href="tel:{{ $message->phone }}">{{ $message->phone }}</a></div>@endif
  @if($message->email)<div><span class="muted">E-poçt:</span> <a href="mailto:{{ $message->email }}">{{ $message->email }}</a></div>@endif
  <div style="white-space:pre-line;background:#F5F7FB;border-radius:10px;padding:16px;line-height:1.6">{{ $message->message }}</div>
  <form method="post" action="{{ route('admin.messages.destroy', $message) }}" onsubmit="return confirm('Mesaj silinsin?')">
    @csrf @method('DELETE')
    <button class="btn danger" type="submit">Sil</button>
  </form>
</div>
@endsection
