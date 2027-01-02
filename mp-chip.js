/* mp-chip.js (7-dic-2026, Mauro: «usá el mismo selector de gambeta»). Chip «ES · 2.50» en la barra, molde de js/region-chip.js de gambeta.ai:
   idioma y formato de cuotas en un solo lugar (MasterProps no muestra precios, por eso no lleva moneda).
   - En el blog (scripts/blog_langs.py) las banderas llevan a la misma nota en cada idioma.
   - Idioma: las 18 banderas salen de los enlaces de .lang-switcher (que quedan en el HTML para Google); elegir una navega a /xx/.
   - Cuotas: «mp_odds_fmt» = 'american' en localStorage; window.mpOdd() del molde la lee al pintar. Cambiarla vuelve a pintar (recarga). */
(function () {
  'use strict';
  if (window.__mpChip) return; window.__mpChip = 1;
  var T = {
    es: ['Cuotas', 'Idioma'], en: ['Odds', 'Language'], pt: ['Odds', 'Idioma'], fr: ['Cotes', 'Langue'], it: ['Quote', 'Lingua'], ru: ['Коэффициенты', 'Язык'],
    ar: ['الاحتمالات', 'اللغة'], zh: ['赔率', '语言'], ja: ['オッズ', '言語'], ko: ['배당률', '언어'], de: ['Quoten', 'Sprache'], tr: ['Oranlar', 'Dil'],
    id: ['Odds', 'Bahasa'], vi: ['Tỷ lệ cược', 'Ngôn ngữ'], th: ['ราคาต่อรอง', 'ภาษา'], pl: ['Kursy', 'Język'], nl: ['Odds', 'Taal'], hi: ['ऑड्स', 'भाषा']
  };
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_) {} return null; }
  function lang() { var l = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase(); return T[l] ? l : 'es'; }
  function odds() { return ls('mp_odds_fmt') === 'american' ? 'american' : 'decimal'; }
  function dec() { return '2.50'; }   // igual que las cuotas de los billetes (toFixed: siempre con punto)
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function txt(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var css = '.navbar .lang-toggle,.lang-switcher{display:none!important}' +
    '#mpReg{position:relative;flex-shrink:0;display:flex;align-items:center;order:2}' +
    '#mpRegBtn{box-sizing:border-box;height:36px;padding:0 12px;border-radius:999px;background:#15130f;border:1px solid rgba(245,239,224,.16);color:#f5efe0;font:700 12.5px Inter,system-ui,sans-serif;display:inline-flex;align-items:center;gap:7px;cursor:pointer;white-space:nowrap}' +
    '#mpRegBtn:hover,#mpRegBtn[aria-expanded="true"]{border-color:#d4a520}#mpRegBtn svg{color:#b8ad96;flex-shrink:0}#mpRegBtn img{width:18px;height:13px;border-radius:2px}' +
    '#mpRegPop{position:absolute;top:calc(100% + 10px);inset-inline-end:0;width:300px;max-width:calc(100vw - 24px);background:#15130f;border:1px solid rgba(245,239,224,.14);border-radius:14px;padding:8px 8px 12px;box-shadow:0 16px 40px rgba(0,0,0,.5);z-index:1200;font-family:Inter,system-ui,sans-serif;box-sizing:border-box}' +
    '#mpRegPop[hidden]{display:none}' +
    '#mpRegPop .rs{font:700 11px Inter,system-ui,sans-serif;color:#b8ad96;letter-spacing:.08em;text-transform:uppercase;padding:12px 8px 6px;margin:0}' +
    '#mpRegPop .rg{display:flex;background:#0b0a08;border:1px solid rgba(245,239,224,.14);border-radius:999px;padding:3px;margin:0 4px}' +
    '#mpRegPop .rg button{flex:1;height:34px;border-radius:999px;border:0;background:transparent;color:#e2dccd;font:700 13px Inter,system-ui,sans-serif;cursor:pointer}' +
    '#mpRegPop .rg button[aria-pressed="true"]{background:#d4a520;color:#0b0a08}' +
    '#mpRegPop .rf{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;padding:0 4px}' +
    '#mpRegPop .rf a{height:34px;padding:3px;border-radius:8px;border:1px solid rgba(245,239,224,.14);background:#0b0a08;display:grid;place-items:center;box-sizing:border-box}' +
    '#mpRegPop .rf a[aria-current="true"]{border:2px solid #d4a520;background:rgba(212,165,32,.14)}' +
    '#mpRegPop .rf img{width:100%;height:100%;object-fit:cover;border-radius:4px;display:block}' +
    '#mpRegPop :focus-visible,#mpRegBtn:focus-visible{outline:2px solid #d4a520;outline-offset:2px}' +
    '@media (max-width:768px){#mpRegBtn{height:40px}' +
    '#mpRegPop{position:fixed;left:0;right:0;bottom:0;top:auto;width:auto;max-width:none;max-height:85vh;overflow-y:auto;border-radius:20px 20px 0 0;padding:22px 16px calc(20px + env(safe-area-inset-bottom));box-shadow:0 0 0 100vmax rgba(0,0,0,.55);z-index:1000}' +
    '#mpRegPop::before{content:"";position:absolute;top:8px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:2px;background:#5a5244}' +
    '#mpRegPop .rf a{height:40px}#mpRegPop .rg button{height:42px}}';

  var GLOBE = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/></svg>';
  var CHEV = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var wrap, btn, pop, opener;

  function label() {
    var l = lang(), o = odds() === 'american' ? '+150' : dec(l);
    btn.innerHTML = GLOBE + '<span>' + l.toUpperCase() + ' · ' + o + '</span>' + CHEV;
    btn.setAttribute('aria-label', T[l][1] + ': ' + l.toUpperCase() + '. ' + T[l][0] + ': ' + o);
  }
  function build() {
    var l = lang(), t = T[l];
    pop.innerHTML = '';
    pop.appendChild(el('p', { 'class': 'rs', id: 'mpRegIdi', style: 'padding-top:6px' }, txt(t[1])));
    var g = el('div', { 'class': 'rf', role: 'group', 'aria-labelledby': 'mpRegIdi' });
    Array.prototype.forEach.call(document.querySelectorAll('.lang-switcher a.lang-flag'), function (src) {
      var k = src.getAttribute('hreflang'), name = src.getAttribute('title') || k, im = src.querySelector('img');
      var a = el('a', { href: src.getAttribute('href'), hreflang: k, lang: k, title: name, 'aria-label': name });
      if (k === l) a.setAttribute('aria-current', 'true');
      if (im) { var c = im.cloneNode(); c.alt = ''; a.appendChild(c); } else a.textContent = k.toUpperCase();
      g.appendChild(a);
    });
    pop.appendChild(g);
    pop.appendChild(el('p', { 'class': 'rs', id: 'mpRegOdd' }, txt(t[0])));
    var o = el('div', { 'class': 'rg', role: 'group', 'aria-labelledby': 'mpRegOdd' });
    [['decimal', dec(l)], ['american', '+150']].forEach(function (p) {
      var b = el('button', { type: 'button', 'aria-pressed': String(odds() === p[0]) }, p[1]);
      b.onclick = function () {
        if (odds() === p[0]) return;
        ls('mp_odds_fmt', p[0]);
        Array.prototype.forEach.call(o.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        label(); location.reload();
      };
      o.appendChild(b);
    });
    pop.appendChild(o);
  }
  function open() {
    opener = btn;
    var movil = false; try { movil = matchMedia('(max-width:768px)').matches; } catch (_) {}
    if (movil) { if (pop.parentNode !== document.body) document.body.appendChild(pop); } else if (pop.parentNode !== wrap) wrap.appendChild(pop);
    build(); pop.hidden = false; btn.setAttribute('aria-expanded', 'true');
    var f = pop.querySelector('[aria-current="true"]') || pop.querySelector('a,button'); if (f) f.focus();
  }
  function close(noFocus) {
    if (pop.hidden) return; pop.hidden = true; btn.setAttribute('aria-expanded', 'false');
    if (!noFocus) try { opener.focus(); } catch (_) {}
  }
  function init() {
    var sw = document.querySelector('.navbar .lang-switcher, .nav .lang-switcher');   // portada (.navbar) o blog (.nav)
    if (!sw || document.getElementById('mpReg')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    wrap = el('div', { id: 'mpReg' });
    btn = el('button', { id: 'mpRegBtn', type: 'button', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', 'aria-controls': 'mpRegPop' });
    pop = el('div', { id: 'mpRegPop', role: 'dialog', hidden: '' });
    wrap.appendChild(btn); wrap.appendChild(pop);
    sw.parentNode.insertBefore(wrap, sw);
    label();
    pop.setAttribute('aria-label', btn.getAttribute('aria-label'));
    btn.onclick = function (e) { e.stopPropagation(); pop.hidden ? open() : close(); };
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target) && !pop.contains(e.target)) close(true); });
    function esc(e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } }
    wrap.addEventListener('keydown', esc); pop.addEventListener('keydown', esc);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* (25-dic-2026, Mauro: «que el BIP y el BIP VIP aparezcan en todo el sitio, incluso en masterprops») Bip, el robot de AutoBet, y su
   gemelo dorado Bip VIP. Es el mismo archivo que usa gambeta.ai (18 idiomas, toma el de <html lang>); se carga desde alla para no
   mantener dos copias. El VIP aparece solo con una sesion de AutoBet con acceso total. Si no carga, no pasa nada. */
(function () {
  try {
    if (window.__gbAb || document.getElementById('gbAbJs')) return;
    var s = document.createElement('script'); s.id = 'gbAbJs'; s.src = 'https://gambeta.ai/autobet/bip'; s.async = true;
    document.head.appendChild(s);
  } catch (e) { /* sin Bip */ }
})();
