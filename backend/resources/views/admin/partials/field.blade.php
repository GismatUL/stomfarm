{{-- One form field. $f = field definition, $value = current value, $locales, $parents (for type parent) --}}
@php
    $name = $f['name'];
    $id = 'f_'.$name;
    $req = !empty($f['required']);
@endphp
@switch($f['type'])
  @case('t-text')
  @case('t-textarea')
    <div class="field">
      <span class="lbl">{{ $f['label'] }}@if($req) *@endif</span>
      <div class="langs">
        @foreach ($locales as $i => $loc)
          <div class="lang">
            <b>{{ strtoupper($loc) }}</b>
            @if($f['type'] === 't-text')
              <input type="text" name="{{ $name }}[{{ $loc }}]" value="{{ old("$name.$loc", is_array($value) ? ($value[$loc] ?? '') : '') }}" aria-label="{{ $f['label'] }} {{ strtoupper($loc) }}" @if($req && $i === 0) required @endif>
            @else
              <textarea name="{{ $name }}[{{ $loc }}]" rows="4" aria-label="{{ $f['label'] }} {{ strtoupper($loc) }}">{{ old("$name.$loc", is_array($value) ? ($value[$loc] ?? '') : '') }}</textarea>
            @endif
          </div>
        @endforeach
      </div>
      @if(!empty($f['help']))<span class="help">{{ $f['help'] }}</span>@endif
    </div>
    @break

  @case('image')
  @case('file')
    <div class="field">
      <label for="{{ $id }}">{{ $f['label'] }}@if($req) *@endif</label>
      @if($value)
        <div class="preview">
          @if($f['type'] === 'image')
            <img src="{{ \App\Support\Media::url($value) }}" alt="">
          @else
            <a href="{{ \App\Support\Media::url($value) }}" target="_blank" rel="noopener">{{ basename($value) }} ↗</a>
          @endif
          @unless($req)
            <label class="check" style="font-weight:500"><input type="checkbox" name="remove_{{ $name }}" value="1"> Sil</label>
          @endunless
        </div>
      @endif
      <input id="{{ $id }}" type="file" name="{{ $name }}" accept="{{ $f['accept'] ?? ($f['type'] === 'image' ? 'image/*' : '') }}">
      @if($value)<span class="help">Yeni fayl seçsəniz köhnəsini əvəz edəcək.</span>@endif
    </div>
    @break

  @case('bool')
    <div class="field">
      <input type="hidden" name="{{ $name }}" value="0">
      <label class="check"><input type="checkbox" name="{{ $name }}" value="1" @checked(old($name, $value))> {{ $f['label'] }}</label>
    </div>
    @break

  @case('select')
    <div class="field">
      <label for="{{ $id }}">{{ $f['label'] }}@if($req) *@endif</label>
      <select id="{{ $id }}" name="{{ $name }}" @if($req) required @endif>
        @unless($req)<option value="">—</option>@endunless
        @foreach ($f['options'] as $k => $label)
          <option value="{{ $k }}" @selected((string) old($name, $value) === (string) $k)>{{ $label }}</option>
        @endforeach
      </select>
    </div>
    @break

  @case('parent')
    <div class="field">
      <label for="{{ $id }}">{{ $f['label'] }}</label>
      <select id="{{ $id }}" name="{{ $name }}">
        <option value="">— Heç kimə (ən yuxarı)</option>
        @foreach ($parents as $k => $label)
          <option value="{{ $k }}" @selected((string) old($name, $value) === (string) $k)>{{ $label }}</option>
        @endforeach
      </select>
    </div>
    @break

  @case('textarea')
    <div class="field">
      <label for="{{ $id }}">{{ $f['label'] }}@if($req) *@endif</label>
      <textarea id="{{ $id }}" name="{{ $name }}" rows="4" @if($req) required @endif>{{ old($name, $value) }}</textarea>
      @if(!empty($f['help']))<span class="help">{{ $f['help'] }}</span>@endif
    </div>
    @break

  @default
    <div class="field">
      <label for="{{ $id }}">{{ $f['label'] }}@if($req) *@endif</label>
      <input id="{{ $id }}"
             type="{{ ['number' => 'number', 'date' => 'date', 'url' => 'url'][$f['type']] ?? 'text' }}"
             name="{{ $name }}"
             value="{{ old($name, $value instanceof \DateTimeInterface ? $value->format('Y-m-d') : $value) }}"
             @if($req) required @endif>
      @if(!empty($f['help']))<span class="help">{{ $f['help'] }}</span>@endif
    </div>
@endswitch
