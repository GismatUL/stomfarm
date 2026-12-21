<!doctype html>
<html lang="az">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Giriş — StomFarm admin</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Oswald:wght@600&display=swap">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0E1B3D;font-family:Inter,system-ui,sans-serif;padding:20px}
form{background:#fff;border-radius:18px;padding:36px;width:100%;max-width:400px;display:flex;flex-direction:column;gap:16px}
h1{margin:0;font-family:Oswald,sans-serif;text-transform:uppercase;color:#13285E;font-size:28px}h1 span{color:#C9650B}
label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#13285E}
input[type=email],input[type=password]{height:46px;border:1px solid #CBD3E3;border-radius:8px;padding:0 12px;font:inherit}
.row{flex-direction:row;align-items:center;gap:8px;font-weight:500}
button{height:48px;border:0;border-radius:10px;background:#13285E;color:#fff;font:inherit;font-weight:700;cursor:pointer}
.err{color:#B42318;font-size:14px;margin:0}
</style>
</head>
<body>
<form method="post" action="{{ route('admin.login.attempt') }}">
  @csrf
  <h1>Stom<span>Farm</span> admin</h1>
  @error('email')<p class="err">{{ $message }}</p>@enderror
  <label>E-poçt<input type="email" name="email" value="{{ old('email') }}" required autofocus autocomplete="username"></label>
  <label>Şifrə<input type="password" name="password" required autocomplete="current-password"></label>
  <label class="row"><input type="checkbox" name="remember" value="1"> Məni yadda saxla</label>
  <button type="submit">Daxil ol</button>
</form>
</body>
</html>
