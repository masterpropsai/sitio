/* ARGENTINA (22-dic-2026, Mauro). Desde hoy rige en Argentina la ley que prohibe promocionar casas de apuestas y bonos.
   Para un visitante de Argentina este archivo saca de la vista todo lo de la casa (barra, botones de apostar, cupones,
   enlaces de afiliado, textos que la nombran o hablan de bonos) y pone como sponsor al Stake Alto Humano de gambeta.ai,
   que es un servicio propio y no una casa.
   Como se sabe que es de Argentina: la zona horaria del equipo (al instante, sin red) o el pais de la conexion
   (gambeta.ai/api/geo). Con cualquiera de las dos alcanza. Vista previa para el equipo: ?mpcc=AR (y ?mpcc=off la quita).
   Lo cargan mp-pv.js (todas las paginas) y autobet/index.html. En la portada, un bloque chico en el <head> ya marca
   <html class="mp-ar"> antes de pintar, asi no se llega a ver la casa. */
(function () {
  var d = document, H = d.documentElement, K = 'mp_cc', on = false;
  var SA = 'https://gambeta.ai/stake-alto?utm_source=masterprops&utm_medium=sponsor-ar';
  var CASA = /refpa\d*\.com|db-?bet\.com|\/go\.html|canaldestrababonos/i;
  var TXT = /db-?bet|\bbonos?\b|\bbonus\b|free ?bet|1er dep[oó]sito|primer dep[oó]sito|casas? de apuestas|promociones en/i;

  function tzAr() {
    try { return /^America\/(Argentina\/|Buenos_Aires|Cordoba|Mendoza|Catamarca|Jujuy|Rosario)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) { return false; }
  }
  function guardado() { try { return localStorage.getItem(K) || ''; } catch (e) { return ''; } }
  function guardar(v) { try { if (v) localStorage.setItem(K, v); else localStorage.removeItem(K); } catch (e) {} }

  function estilos() {
    if (d.getElementById('mp-ar-css')) return;
    var s = d.createElement('style'); s.id = 'mp-ar-css';
    s.textContent = 'html.mp-ar .sponsor-bar .sponsor-inner,html.mp-ar .db-cta,html.mp-ar .mp-hero-cta,html.mp-ar .gp-cta-secondary,html.mp-ar .bet-btn,html.mp-ar .leg-link,html.mp-ar .db-logo,html.mp-ar .db-register,html.mp-ar .db-text,html.mp-ar .db-cta-btn,html.mp-ar #coupon-modal,html.mp-ar a[href*="refpa"],html.mp-ar a[href*="go.html"],html.mp-ar a[href*="db-bet.com"],html.mp-ar a[href*="canaldestrababonos"],html.mp-ar [data-mp-ar-fuera]{display:none!important}' +
      '.mp-ar-sp{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:9px 14px;background:#0b1712;border-bottom:1px solid #f5c451;color:#f2f7f4;font:600 14px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:center}' +
      '.mp-ar-sp span{color:#c3d4cb;font-weight:500}.mp-ar-sp a{display:inline-block;padding:6px 14px;border-radius:999px;background:#f5c451;color:#1b1405;font-weight:700;text-decoration:none;min-height:24px}' +
      '.mp-ar-sp a:focus-visible{outline:2px solid #fff;outline-offset:2px}.mp-ar-pie{color:#f5c451;font-weight:700;text-decoration:underline}';
    (d.head || H).appendChild(s);
  }

  // Lo que no se puede ocultar por clase: enlaces a la casa armados despues y textos que la nombran o hablan de bonos.
  function limpiar() {
    try {
      var as = d.querySelectorAll('a[href]');
      for (var i = 0; i < as.length; i++) if (CASA.test(as[i].getAttribute('href') || '')) as[i].setAttribute('data-mp-ar-fuera', '1');
      var w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT, null), n, fuera = [];
      while ((n = w.nextNode())) {
        var p = n.parentElement;
        if (!p || !TXT.test(n.nodeValue || '')) continue;
        if (p.closest('script,style,noscript,.mp-ar-sp,[data-mp-ar-fuera]')) continue;
        fuera.push(p.closest('a[href*="t.me"]') || p.closest('.mp-how-step,.cm-step,.faq-item,details,li,p,a,button,h3,h4,.db-cta,.channel-desc,.channel-title') || p);
      }
      for (var j = 0; j < fuera.length; j++) fuera[j].setAttribute('data-mp-ar-fuera', '1');
    } catch (e) {}
  }

  function sponsor() {
    try {
      if (!d.body || d.querySelector('.mp-ar-sp')) return;
      var b = d.createElement('div'); b.className = 'mp-ar-sp';
      b.innerHTML = '<strong>Sponsor: Stake Alto Humano</strong> <span>El pick del día de gambeta.ai, con su argumento y su historial.</span> <a href="' + SA + '" target="_blank" rel="noopener">Ver el Stake Alto</a>';
      var bar = d.querySelector('.sponsor-bar');
      if (bar) bar.appendChild(b); else { b.setAttribute('role', 'complementary'); b.setAttribute('aria-label', 'Sponsor'); d.body.insertBefore(b, d.body.firstChild); }
      var pie = d.querySelector('.mp-foot-sponsor');
      if (pie) pie.innerHTML = '<span>Main Sponsor:</span> <a class="mp-ar-pie" href="' + SA + '" target="_blank" rel="noopener">Stake Alto Humano · gambeta.ai</a>';
    } catch (e) {}
  }

  function activar() {
    if (on) return; on = true;
    H.classList.add('mp-ar'); estilos();
    var correr = function () { sponsor(); limpiar(); };
    if (d.body) correr();
    d.addEventListener('DOMContentLoaded', correr);
    window.addEventListener('load', correr);
    // Los billetes se pintan despues (y se repintan al filtrar): se vuelve a limpiar cuando cambia la pagina.
    try {
      var t = 0, mo = new MutationObserver(function () { clearTimeout(t); t = setTimeout(limpiar, 120); });
      var mirar = function () { if (d.body) mo.observe(d.body, { childList: true, subtree: true }); };
      if (d.body) mirar(); else d.addEventListener('DOMContentLoaded', mirar);
    } catch (e) {}
    // Por si queda algun enlace a la casa a la vista: el click no sale hacia ella.
    d.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (a && CASA.test(a.getAttribute('href') || '')) { ev.preventDefault(); ev.stopPropagation(); }
    }, true);
  }

  var pv = '';
  try { pv = (new URLSearchParams(location.search).get('mpcc') || '').toUpperCase(); } catch (e) {}
  if (pv === 'OFF') { guardar(''); pv = ''; }
  if (pv === 'AR') guardar('AR');
  if (pv === 'AR' || tzAr() || guardado() === 'AR') activar();
  if (!pv) {
    try {
      fetch('https://gambeta.ai/api/geo', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
        var c = String((j && j.country) || '').toUpperCase();
        if (/^[A-Z]{2}$/.test(c)) { guardar(c); if (c === 'AR') activar(); }
      }).catch(function () {});
    } catch (e) {}
  }
})();
