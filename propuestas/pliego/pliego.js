/* El pliego: vistas, tema, piezas y la hoja que se despliega. Sin dependencias. */
(function () {
'use strict';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var raiz = document.documentElement, TR = window.TRABAJOS, PAG = window.PAGINAS;
var telefono = matchMedia('(max-width:640px)'), calma = matchMedia('(prefers-reduced-motion:reduce)');
var TITULO = document.title;

/* En teléfono, el último de un capítulo impar va con el texto al lado. */
$$('.capitulo').forEach(function (c) { var u = $$('.it.u1', c); if (u.length % 2) u[u.length - 1].classList.add('solo'); });

/* Vistas: el inicio es una página; cada trabajo se abre en la suya. La dirección manda, así el botón atrás funciona. */
history.scrollRestoration = 'manual';
var alturaCasa = 0, porEnlace = false, vista = null;
function saltar(y) { var a = raiz.style.scrollBehavior; raiz.style.scrollBehavior = 'auto'; scrollTo(0, y); raiz.style.scrollBehavior = a; }
function ruta() {
  var id = decodeURIComponent(location.hash.slice(1)), enlace = porEnlace; porEnlace = false;
  if (TR[id]) {
    if (vista === null) alturaCasa = null; else if (vista === '') alturaCasa = ultimaCasa;
    raiz.dataset.vista = 'proyecto';
    $$('.proyecto').forEach(function (p) { p.classList.toggle('vivo', p.id === id); });
    var previo = vista; vista = id; saltar(0); verPruebas(); document.title = TR[id].titulo + ', por Nous Diseño';
    if (previo !== null) $('#' + id + ' h1').focus({ preventScroll: true });
    marcar(); return;
  }
  var antes = vista; vista = ''; delete raiz.dataset.vista; document.title = TITULO;
  var d = id && document.getElementById(id);
  if (antes && (!enlace || id === 'trabajos')) {
    /* Se vuelve al mismo trabajo en la lista, no al principio. */
    var it = $('.it a[href="#' + antes + '"]');
    if (!enlace && alturaCasa !== null) saltar(alturaCasa); else if (it) saltar(it.getBoundingClientRect().top + scrollY - 130);
    if (it) it.focus({ preventScroll: true });
  } else if (d) {
    if (antes) raiz.style.scrollBehavior = 'auto';
    d.scrollIntoView(); raiz.style.scrollBehavior = ''; d.focus({ preventScroll: true });
  } else if (antes === null) saltar(0);
  ultimaCasa = scrollY; marcar();
}
var ultimaCasa = 0;
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[href^="#"]'); if (!a) return;
  porEnlace = true;
  if (a.hash === location.hash && !a.closest('dialog')) { porEnlace = false; if (!TR[a.hash.slice(1)]) { e.preventDefault(); var d = $(a.hash); d.scrollIntoView(); d.focus({ preventScroll: true }); } }
}, true);
addEventListener('hashchange', ruta);

/* Dónde estás */
var secs = ['trabajos', 'nosotros', 'contacto'], tipos = $$('.capitulo');
function marcar() {
  var act = '', tp = '';
  if (vista) { act = 'trabajos'; }
  else {
    var m = innerHeight * .4;
    secs.forEach(function (s) { if ($('#' + s).getBoundingClientRect().top < m) act = s; });
    if (innerHeight + scrollY > raiz.scrollHeight - 4) act = 'contacto';
    tipos.forEach(function (t) { if (t.getBoundingClientRect().top < m) tp = t.id; }); if (act !== 'trabajos') tp = '';
  }
  $$('.barra [data-m]').forEach(function (a) { if (a.dataset.m === act) a.setAttribute('aria-current', vista ? 'true' : 'location'); else a.removeAttribute('aria-current'); });
  $$('.tipos a').forEach(function (a) { if (a.hash === '#' + tp) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
}
var pend = false;
addEventListener('scroll', function () { if (!vista) ultimaCasa = scrollY; if (!pend) { pend = true; requestAnimationFrame(function () { pend = false; marcar(); }); } }, { passive: true });

/* Tema */
var bt = $('#tema');
function rotulo() { var o = raiz.dataset.tema === 'oscuro'; bt.textContent = o ? 'Claro' : 'Oscuro'; bt.setAttribute('aria-label', (o ? 'Claro' : 'Oscuro') + ', cambiar los colores del sitio'); }
bt.addEventListener('click', function () {
  raiz.dataset.tema = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
  try { localStorage.setItem('nous-pliego-tema', raiz.dataset.tema); } catch (e) {} rotulo();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
  var g; try { g = localStorage.getItem('nous-pliego-tema'); } catch (x) {} if (!g) { raiz.dataset.tema = e.matches ? 'oscuro' : 'claro'; rotulo(); }
});
rotulo();

/* Diálogos: también se cierran con el botón atrás */
var dVis = $('#visor');
function abrir(d) { history.pushState({ capa: 1 }, ''); d.showModal(); }
function cerrar() { history.back(); }
addEventListener('popstate', function () { [dVis].forEach(function (d) { if (d.open) d.close(); }); });
$$('[data-cerrar]').forEach(function (b) { b.addEventListener('click', cerrar); });
[dVis].forEach(function (d) { d.addEventListener('cancel', function (e) { e.preventDefault(); cerrar(); }); });

/* Imágenes en grande */
var V = { id: null, i: 0 };
function verImg() {
  var t = TR[V.id], m = t.imgs[V.i], im = $('#vis-i');
  im.width = m[1]; im.height = m[2]; im.src = '../../assets/' + V.id + '/' + m[0] + '-1200.webp'; im.alt = t.titulo + ', imagen ' + (V.i + 1);
  $('#vis-n').textContent = (V.i + 1) + ' de ' + t.imgs.length;
}
function mover(d) { var n = TR[V.id].imgs.length; V.i = (V.i + d + n) % n; verImg(); }
document.addEventListener('click', function (e) {
  var b = e.target.closest('button[data-visor]'); if (!b) return;
  V.id = b.dataset.visor; V.i = +b.dataset.i; $('#vis-t').textContent = TR[V.id].titulo; verImg(); abrir(dVis);
});
$('#vis-a').addEventListener('click', function () { mover(-1); }); $('#vis-s').addEventListener('click', function () { mover(1); });
dVis.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') mover(1); if (e.key === 'ArrowLeft') mover(-1); });

/* Piezas de los trabajos */
function grupo(attr, fn) {
  var bs = $$('.proyecto .mandos button[' + attr + ']');
  bs.forEach(function (b) { b.addEventListener('click', function () { bs.forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); fn(b.getAttribute(attr)); }); });
}
var mesa = $('#mesa-cerezo'), cortar = $('#cortar');
grupo('data-arch', function (i) { $$('.arch', mesa).forEach(function (a) { a.hidden = a.dataset.i !== i; }); });
cortar.addEventListener('click', function () { var c = mesa.classList.toggle('cortado'); cortar.setAttribute('aria-pressed', c); cortar.textContent = c ? 'Ver sin cortar' : 'Cortar las páginas'; });
grupo('data-q', function (i) { $$('#quiltro .cuadro').forEach(function (c) { c.hidden = c.dataset.i !== i; }); });
var tapas = $$('.proyecto .pila button');
tapas.forEach(function (b) { b.addEventListener('click', function () { tapas.forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); }); });
var pru = $('#pruebas'), ZONAS = { letras: [.02, .02, .62, .47], simbolos: [.64, .02, .35, .96], nombre: [.02, .47, .62, .5], elegida: [.47, .64, .17, .19] };
function verPruebas() {
  var capa = $('.capa', pru), z = ZONAS[pru.dataset.ver];
  if (!telefono.matches) { capa.style.transform = ''; return; }
  var w = pru.clientWidth, h = w * 2 / 3, H = pru.clientHeight; if (!w) return;
  if (!z) { capa.style.transform = 'translate(0,' + (H - h) / 2 + 'px)'; return; }
  var s = Math.min(w / (z[2] * w), H / (z[3] * h)) * .96;
  capa.style.transform = 'translate(' + (w / 2 - (z[0] + z[2] / 2) * w * s) + 'px,' + (H / 2 - (z[1] + z[3] / 2) * h * s) + 'px) scale(' + s + ')';
}
grupo('data-ver', function (v) { pru.dataset.ver = v; verPruebas(); });
$$('[data-girar]').forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', $('#' + b.dataset.girar).classList.toggle('girada')); }); });

addEventListener('resize', function () { verPruebas(); marcar(); });
ruta();
/* Al cargar con ancla, las letras pueden mover la página: se corrige una vez. */
if (document.fonts && location.hash && !vista) document.fonts.ready.then(function () { var d = document.getElementById(location.hash.slice(1)); if (d) { raiz.style.scrollBehavior = 'auto'; d.scrollIntoView(); raiz.style.scrollBehavior = ''; } });
})();
