/* Bandera del visitante al lado del sponsor (29-dic-2026, Mauro). DBbet se muestra en todos los paises; en el boton
   de la barra del sponsor va la bandera del pais desde donde se entra. Excepcion pedida por Mauro: desde Argentina
   el boton sale igual que siempre, sin bandera ni mencion del pais.
   El pais sale de gambeta.ai/api/geo y se recuerda en el equipo (mp_cc) para pintarlo al instante la proxima vez.
   Vista previa para el equipo: ?mpcc=BR (cualquier codigo de dos letras). Lo carga mp-pv.js en todas las paginas.
   Reemplaza a mp-ar.js (22-dic-2026), que desde Argentina ocultaba la casa.
   Argentina (29-dic-2026, Mauro): la marca queda solo en las cuotas y en los botones de los billetes; lo promocional
   (barra del sponsor, registro, bono, app, pie) se oculta con la clase mp-ar de <html>. La portada ya la marca antes
   de pintar por zona horaria o pais guardado; aca se completa con el pais de la conexion. */
(function () {
  var d = document, K = 'mp_cc', cc = '';
  function guardado() { try { return localStorage.getItem(K) || ''; } catch (e) { return ''; } }
  function guardar(v) { try { localStorage.setItem(K, v); } catch (e) {} }
  function pintar() {
    try {
      var bs = d.querySelectorAll('.sponsor-bar .db-register');
      for (var i = 0; i < bs.length; i++) {
        var b = bs[i], img = b.querySelector('img.mp-bnd');
        if (!/^[A-Z]{2}$/.test(cc) || cc === 'AR') { if (img) img.remove(); continue; }
        if (!img) {
          img = d.createElement('img'); img.className = 'mp-bnd'; img.alt = ''; img.width = 20; img.height = 15;
          img.style.cssText = 'border-radius:2px;vertical-align:middle;margin-right:6px;flex-shrink:0';
          img.onerror = function () { this.remove(); };
          b.insertBefore(img, b.firstChild);
        }
        var src = 'https://flagcdn.com/w40/' + cc.toLowerCase() + '.png';
        if (img.getAttribute('src') !== src) img.src = src;
      }
    } catch (e) {}
  }
  function tzAr() {
    try { return /^America\/(Argentina\/|Buenos_Aires|Cordoba|Mendoza|Catamarca|Jujuy|Rosario)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) { return false; }
  }
  function poner(v) {
    v = String(v || '').toUpperCase(); if (!/^[A-Z]{2}$/.test(v)) return; cc = v;
    if (cc === 'AR') d.documentElement.classList.add('mp-ar');
    if (d.body) pintar();
  }

  var pv = '';
  try { pv = (new URLSearchParams(location.search).get('mpcc') || '').toUpperCase(); } catch (e) {}
  d.addEventListener('DOMContentLoaded', pintar);
  if (/^[A-Z]{2}$/.test(pv)) { poner(pv); return; }
  if (tzAr()) d.documentElement.classList.add('mp-ar');
  poner(guardado());
  try {
    fetch('https://gambeta.ai/api/geo', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      var c = String((j && j.country) || '').toUpperCase();
      if (/^[A-Z]{2}$/.test(c)) { guardar(c); poner(c); }
    }).catch(function () {});
  } catch (e) {}
})();
