<!doctype html>
<html lang="az">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>@yield('title', 'İdarəetmə') — StomFarm admin</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@600&display=swap">
<style>
:root{--navy:#13285E;--ink:#0E1B3D;--orange:#F28C1E;--orange-t:#B5560A;--muted:#55607A;--line:#E3E8F1;--bg:#F5F7FB;--ok:#1B7A43;--err:#B42318}
*{box-sizing:border-box}
body{margin:0;font-family:Inter,system-ui,sans-serif;color:var(--ink);background:var(--bg);font-size:15px}
a{color:var(--navy)}
.shell{display:flex;flex-wrap:wrap;min-height:100vh}
.side{flex:1 1 250px;max-width:280px;background:var(--ink);color:#C9D2E6;padding:20px 14px;display:flex;flex-direction:column;gap:4px}
.side .brand{display:flex;align-items:center;gap:10px;padding:6px 10px 18px;color:#fff;font-family:Oswald,sans-serif;font-size:20px;letter-spacing:.04em;text-decoration:none}
.side .brand span{color:var(--orange)}
.side details{margin-top:8px}
.side summary{display:flex;justify-content:space-between;align-items:center;padding:9px 10px;border-radius:8px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#A3AFCB;font-weight:600;cursor:pointer;list-style:none;user-select:none}
.side summary::-webkit-details-marker{display:none}
.side summary::after{content:"";width:6px;height:6px;margin-right:4px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(-45deg);transition:transform .15s}
.side details[open]>summary::after{transform:rotate(45deg)}
.side summary:hover{background:#1C2D5C;color:#fff}
.side summary:focus-visible{outline:2px solid var(--orange);outline-offset:1px}
.side .sub{display:flex;flex-direction:column;gap:4px;margin:4px 0 4px 12px;padding-left:8px;border-left:1px solid #2A3B6B}
.side a.nav{display:flex;justify-content:space-between;align-items:center;padding:9px 10px;border-radius:8px;color:#E6EBF5;text-decoration:none;font-size:14px}
.side a.nav:hover{background:#1C2D5C}
.side a.nav.on{background:var(--orange);color:var(--ink);font-weight:600}
.badge{background:var(--orange);color:var(--ink);border-radius:999px;font-size:11px;font-weight:700;padding:2px 8px}
.main{flex:999 1 640px;min-width:0;padding:28px 32px 60px}
.top{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:22px}
h1{font-family:Oswald,sans-serif;text-transform:uppercase;font-size:30px;margin:0;color:var(--navy);letter-spacing:.01em}
.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:22px}
.btn{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 18px;border-radius:10px;border:0;background:var(--navy);color:#fff;font:inherit;font-weight:600;text-decoration:none;cursor:pointer}
.btn.alt{background:#fff;color:var(--navy);border:1px solid #CBD3E3}
.btn.orange{background:var(--orange);color:var(--ink)}
.btn.danger{background:#fff;color:var(--err);border:1px solid #F1C4BF}
.btn.sm{height:34px;padding:0 12px;font-size:13px}
table{width:100%;border-collapse:collapse}
th,td{text-align:left;padding:12px 10px;border-bottom:1px solid var(--line);vertical-align:middle}
th{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:600}
.thumb{width:56px;height:56px;object-fit:contain;border-radius:8px;background:var(--bg);border:1px solid var(--line)}
.pill{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:600;background:var(--bg);color:var(--navy)}
.pill.on{background:#E4F4EA;color:var(--ok)}.pill.off{background:#F3F4F6;color:#6B7280}
.flash{padding:12px 16px;border-radius:10px;margin-bottom:18px;font-weight:500}
.flash.ok{background:#E4F4EA;color:var(--ok)}.flash.err{background:#FDECEA;color:var(--err)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:16px}
.field{display:flex;flex-direction:column;gap:6px;margin-bottom:18px}
.field>label,.field>.lbl{font-size:13px;font-weight:600;color:var(--navy)}
.field .help{font-size:12px;color:var(--muted)}
input[type=text],input[type=email],input[type=password],input[type=url],input[type=number],input[type=date],select,textarea{width:100%;height:42px;border:1px solid #CBD3E3;border-radius:8px;padding:0 12px;font:inherit;background:#fff;color:var(--ink)}
textarea{height:auto;min-height:96px;padding:10px 12px;resize:vertical;line-height:1.5}
input:focus,select:focus,textarea:focus{outline:2px solid var(--orange);outline-offset:1px;border-color:transparent}
.langs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:10px}
.lang{position:relative}
.lang b{position:absolute;top:-8px;left:10px;background:#fff;padding:0 6px;font-size:10px;letter-spacing:.1em;color:var(--orange-t)}
.check{display:flex;align-items:center;gap:10px;font-weight:600;color:var(--navy);font-size:14px;min-height:42px}
.check input{width:20px;height:20px;accent-color:var(--navy)}
.preview{display:flex;align-items:center;gap:14px;margin-bottom:6px}
.preview img{max-width:160px;max-height:100px;border-radius:8px;border:1px solid var(--line);background:var(--bg);object-fit:contain}
.errors{color:var(--err);font-size:13px}
.section-title{font-family:Oswald,sans-serif;text-transform:uppercase;color:var(--navy);font-size:18px;margin:0 0 16px}
.muted{color:var(--muted)}
.att{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.att .item{border:1px solid var(--line);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;font-size:12px}
.att .item img{width:100%;height:100px;object-fit:cover;border-radius:6px;background:var(--bg)}
.att .doc{height:100px;border-radius:6px;background:var(--bg);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--navy)}
@media (max-width:700px){.side{max-width:none}.main{padding:20px 16px}}
</style>
</head>
<body>
<div class="shell">
  <aside class="side">
    <a class="brand" href="{{ route('admin.dashboard') }}">STOM<span>FARM</span> · admin</a>
    <a class="nav {{ request()->routeIs('admin.dashboard') ? 'on' : '' }}" href="{{ route('admin.dashboard') }}">İdarə paneli</a>
    <a class="nav {{ request()->routeIs('admin.settings') ? 'on' : '' }}" href="{{ route('admin.settings') }}">Ümumi məlumatlar</a>
    @php
        $menuUnread = \App\Models\ContactMessage::whereNull('read_at')->count();
        $menu = [];
        foreach (\App\Support\AdminResources::all() as $slug => $r) { $menu[$r['group']][$slug] = $r['title']; }
        $current = request()->route('resource');
    @endphp
    <a class="nav {{ request()->routeIs('admin.messages.*') ? 'on' : '' }}" href="{{ route('admin.messages.index') }}">Müraciətlər @if($menuUnread)<span class="badge">{{ $menuUnread }}</span>@endif</a>
    @foreach ($menu as $group => $links)
      <details data-group="{{ $group }}" @if($current && isset($links[$current])) open data-active @endif>
        <summary>{{ $group }}</summary>
        <div class="sub">
          @foreach ($links as $slug => $title)
            <a class="nav {{ $current === $slug ? 'on' : '' }}" href="{{ route('admin.resource.index', $slug) }}">{{ $title }}</a>
          @endforeach
        </div>
      </details>
    @endforeach
    <details data-group="Hesab" @if(request()->routeIs('admin.account')) open data-active @endif>
      <summary>Hesab</summary>
      <div class="sub">
        <a class="nav {{ request()->routeIs('admin.account') ? 'on' : '' }}" href="{{ route('admin.account') }}">Şifrəni dəyiş</a>
        <form method="post" action="{{ route('admin.logout') }}">@csrf<button class="nav" style="all:unset;display:block;padding:9px 10px;color:#E6EBF5;cursor:pointer;font-size:14px">Çıxış</button></form>
      </div>
    </details>
  </aside>
  <script>
  // Açıq/bağlı qrupları yadda saxla; aktiv səhifənin qrupu həmişə açıq gəlir.
  (function () {
    var key = 'admin-menu', state = {};
    try { state = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) {}
    document.querySelectorAll('.side details').forEach(function (d) {
      var name = d.dataset.group;
      if (!('active' in d.dataset) && state[name]) d.open = true;
      d.querySelector('summary').addEventListener('click', function () {
        state[name] = !d.open; // click, brauzer vəziyyəti dəyişməzdən əvvəl gəlir
        try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
      });
    });
  })();
  </script>
  <main class="main">
    @if (session('ok'))<div class="flash ok">{{ session('ok') }}</div>@endif
    @if ($errors->any())<div class="flash err">Xətaları düzəldin: {{ implode(' ', $errors->all()) }}</div>@endif
    @yield('content')
  </main>
</div>
</body>
</html>
