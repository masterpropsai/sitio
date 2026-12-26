/* Visitas de MasterProps (5-dic-2026). Cuenta paginas vistas y unos pocos eventos en el contador propio
   (worker de gambeta.ai, /mp/pv). No usa cookies ni guarda nada en el equipo del visitante. Si falla, no pasa nada. */
(function () {
  var U = 'https://apuestas-api.mauro-union10.workers.dev/mp/pv';
  function enviar(o) {
    try {
      var b = JSON.stringify(o);
      if (navigator.sendBeacon) navigator.sendBeacon(U, b);
      else fetch(U, { method: 'POST', body: b, keepalive: true, mode: 'no-cors' });
    } catch (e) { /* medir nunca rompe la pagina */ }
  }
  window.mpEv = function (nombre) { enviar({ p: location.pathname, e: String(nombre || '') }); };
  /* La pagina ya avisaba sus eventos con clarity('event', nombre): se reciben aca. */
  window.clarity = function (tipo, nombre) { if (tipo === 'event') window.mpEv(nombre); };
  // ?de=gambeta-tg|x|mail|jornal|home: lo que manda gambeta.ai/mp-billete. Se cuenta como origen (el salto no deja referrer).
  var de = ''; try { de = (new URLSearchParams(location.search).get('de') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30); } catch (e) {}
  enviar({ p: location.pathname, r: de ? 'https://' + de + '/' : (document.referrer || '') });
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('refpa96317.com') > -1) window.mpEv('clic_dbbet');
    else if (h.indexOf('go.html') > -1) window.mpEv('clic_cupon');
    else if (h.indexOf('t.me/') > -1) window.mpEv('clic_telegram');
  }, true);
  // (22-dic-2026) Argentina: ley que prohibe promocionar casas y bonos. mp-ar.js oculta la casa y pone al Stake Alto de sponsor.
  try { if (!document.querySelector('script[src*="mp-ar.js"]')) { var s = document.createElement('script'); s.src = '/mp-ar.js?v=1'; s.async = false; (document.head || document.documentElement).appendChild(s); } } catch (e) {}
})();
