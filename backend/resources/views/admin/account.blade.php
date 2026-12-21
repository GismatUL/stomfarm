@extends('admin.layout')
@section('title', 'Şifrəni dəyiş')
@section('content')
<div class="top"><h1>Şifrəni dəyiş</h1></div>
<form class="card" method="post" action="{{ route('admin.account.update') }}" style="max-width:520px">
  @csrf
  <div class="field"><label for="cp">Hazırkı şifrə</label><input id="cp" type="password" name="current_password" required autocomplete="current-password"></div>
  <div class="field"><label for="np">Yeni şifrə (ən azı 10 simvol)</label><input id="np" type="password" name="password" required autocomplete="new-password"></div>
  <div class="field"><label for="np2">Yeni şifrə təkrar</label><input id="np2" type="password" name="password_confirmation" required autocomplete="new-password"></div>
  <button class="btn" type="submit">Yadda saxla</button>
</form>
@endsection
