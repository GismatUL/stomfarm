@extends('admin.layout')
@section('title', 'Müraciətlər')
@section('content')
<div class="top"><h1>Saytdan müraciətlər</h1></div>
<div class="card" style="padding:8px 16px;overflow-x:auto">
  <table>
    <thead><tr><th>Tarix</th><th>Ad</th><th>Şirkət</th><th>Əlaqə</th><th>Mesaj</th><th></th></tr></thead>
    <tbody>
    @forelse ($messages as $m)
      <tr style="{{ $m->read_at ? '' : 'font-weight:600' }}">
        <td style="white-space:nowrap">{{ $m->created_at->format('d.m.Y H:i') }}</td>
        <td>{{ $m->name }}</td>
        <td>{{ $m->company }}</td>
        <td>{{ $m->phone ?: $m->email }}</td>
        <td>{{ \Illuminate\Support\Str::limit($m->message, 70) }}</td>
        <td><a class="btn sm alt" href="{{ route('admin.messages.show', $m) }}">Aç</a></td>
      </tr>
    @empty
      <tr><td colspan="6" class="muted">Hələ müraciət yoxdur.</td></tr>
    @endforelse
    </tbody>
  </table>
</div>
<div style="margin-top:16px">{{ $messages->links('pagination::simple-default') }}</div>
@endsection
