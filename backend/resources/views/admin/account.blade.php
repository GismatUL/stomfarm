@extends('admin.layout')
@section('title', 'Şifrəni dəyiş')
@section('content')
<style>
.pw{position:relative}
.pw input{padding-right:46px}
.pw input::-ms-reveal{display:none}
.eye{position:absolute;top:0;right:0;width:42px;height:42px;padding:0;border:0;border-radius:8px;background:none;color:var(--muted);cursor:pointer;display:flex;align-items:center;justify-content:center}
.eye:hover{color:var(--navy)}
.eye:focus-visible{outline:2px solid var(--orange);outline-offset:-3px}
.eye svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.eye[aria-pressed=false] .slash{display:none}
</style>
<div class="top"><h1>Şifrəni dəyiş</h1></div>
<form class="card" method="post" action="{{ route('admin.account.update') }}" style="max-width:520px">
  @csrf
  <div class="field"><label for="cp">Hazırkı şifrə</label>
    <div class="pw"><input id="cp" type="password" name="current_password" required autocomplete="current-password">
      <button class="eye" type="button" aria-label="Şifrəni göstər" aria-pressed="false" title="Şifrəni göstər"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="slash" d="M4 4l16 16"/></svg></button></div>
  </div>
  <div class="field"><label for="np">Yeni şifrə (ən azı 10 simvol)</label>
    <div class="pw"><input id="np" type="password" name="password" required autocomplete="new-password">
      <button class="eye" type="button" aria-label="Şifrəni göstər" aria-pressed="false" title="Şifrəni göstər"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="slash" d="M4 4l16 16"/></svg></button></div>
  </div>
  <div class="field"><label for="np2">Yeni şifrə təkrar</label>
    <div class="pw"><input id="np2" type="password" name="password_confirmation" required autocomplete="new-password">
      <button class="eye" type="button" aria-label="Şifrəni göstər" aria-pressed="false" title="Şifrəni göstər"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="slash" d="M4 4l16 16"/></svg></button></div>
  </div>
  <button class="btn" type="submit">Yadda saxla</button>
</form>
<script>
document.querySelectorAll('.eye').forEach(function (btn) {
  var input = btn.parentNode.querySelector('input');
  function show(on) {
    input.type = on ? 'text' : 'password';
    btn.setAttribute('aria-pressed', on);
    btn.title = on ? 'Şifrəni gizlət' : 'Şifrəni göstər';
  }
  btn.addEventListener('click', function () { show(input.type === 'password'); });
  // Göndərməzdən əvvəl gizlət ki, brauzer şifrəni adi mətn kimi yadda saxlamasın.
  input.form.addEventListener('submit', function () { show(false); });
});
</script>
@endsection
