/* La hoja que se dobla. Una sola posición (t, en pantallas recorridas) decide todo: desplegar, doblar y hojear.
   Se puede ir y volver, y nada se mueve solo. */
(function () {
'use strict';
var raiz = document.documentElement, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
raiz.classList.add('dob');
var TR = window.TRABAJOS, PAG = window.PAGINAS, sec = $('#inicio'), tab = $('.tablado'), escena = $('#escena'), base = $('.libro-abierto');
var tactil = matchMedia('(hover:none) and (pointer:coarse)').matches;

/* Imposición de dieciséis páginas: doblando la mitad izquierda por detrás y luego la fila de arriba,
   quedan a la vista la última página y la portada. */
var GRANDE = [[[5, 12, 9, 8], [4, 13, 16, 1]], [[7, 10, 11, 6], [2, 15, 14, 3]]], CHICA = [[[13, 4], [16, 1]], [[3, 14], [2, 15]]];
var CALLE = .22, MARGEN = .5, E = null, moldes = {};
$$('[data-p]', $('#hojas').content).forEach(function (d) { d.dataset.p.split('-').forEach(function (n) { moldes[n] = d.firstElementChild; }); });
function celda(n, cabeza) {
  var a = document.createElement('a'), c = moldes[n].cloneNode(true); a.className = 'celda';
  a.href = PAG[n] === 'portada' ? '#trabajos' : '#' + PAG[n]; a.tabIndex = -1;
  a.setAttribute('aria-label', 'Página ' + n + ': ' + (TR[PAG[n]] ? TR[PAG[n]].titulo : 'portada'));
  c.setAttribute('aria-hidden', 'true');
  if (c.classList.contains('doble')) { $('.c', c).classList.add(n % 2 ? 'mitad-d' : 'mitad-i'); c.classList.remove('doble'); $(n % 2 ? '.folio.izq' : '.folio.der', c).remove(); }
  $$('img', c).forEach(function (i) { i.loading = 'eager'; });
  if (cabeza) c.classList.add('cabeza'); a.appendChild(c); return a;
}
/* Marcas: continuas donde se corta, segmentadas donde se dobla. */
function marcas(M, X, cols) {
  var d = '', p = '', a = .09, b = .36;
  function v(x, seg) { var s = 'M' + x + ' ' + a + 'V' + b + 'M' + x + ' ' + (M.h - b) + 'V' + (M.h - a); if (seg) p += s; else d += s; }
  function hh(y) { d += 'M' + a + ' ' + y + 'H' + b + 'M' + (M.w - b) + ' ' + y + 'H' + (M.w - a); }
  v(X[0]); v(X[cols - 1] + 3); v(X[1], true); if (cols > 2) { v(X[1] + 3); v(X[2]); v(X[3], true); }
  hh(MARGEN); hh(MARGEN + 4); hh(MARGEN + 4 + CALLE); hh(M.h - MARGEN);
  return '<svg class="marcas" viewBox="0 0 ' + M.w + ' ' + M.h + '" aria-hidden="true" stroke-width=".016"><path d="' + d + '"/><path d="' + p + '" stroke-dasharray=".055 .04"/></svg>';
}
function caja(cl, padre) { var d = document.createElement('div'); d.className = cl; padre.appendChild(d); return d; }

function armar() {
  var W = tab.clientWidth, H = tab.clientHeight, alto = W < H || W < 641 && H > 540, F = alto ? CHICA : GRANDE, cols = alto ? 2 : 4, X = [];
  for (var x = 0; x < cols; x++) X.push(MARGEN + x * 3 + (x > 1 ? CALLE : 0));
  var M = { w: 2 * MARGEN + cols * 3 + (cols > 2 ? CALLE : 0), h: 2 * MARGEN + 8 + CALLE };
  if (!E || E.cols !== cols) {
    escena.innerHTML = ''; var mundo = caja('mundo', escena), fondo = caja('fondo', mundo), piezas = [], tomo = caja('tomo', escena), hojas = [];
    fondo.innerHTML = marcas(M, X, cols);
    for (var f = 0; f < 2; f++) for (var i = 0; i < cols; i++) {
      var p = caja('pieza', mundo), a = caja('lado frente', p), b = caja('lado dorso', p);
      a.appendChild(celda(F[0][f][i], f === 0)); b.appendChild(celda(F[1][f][cols - 1 - i], f === 0)); b.inert = true; piezas.push({ el: p, a: a, c: i, f: f });
    }
    for (var h = 1; h <= 8; h++) { var o = caja('hojita', tomo), fr = caja('lado frente', o), dr = caja('lado dorso', o); fr.appendChild(celda(2 * h - 1)); dr.appendChild(celda(2 * h)); hojas.push({ el: o, fr: fr, dr: dr }); }
    E = { mundo: mundo, fondo: fondo, piezas: piezas, tomo: tomo, hojas: hojas, cols: cols };
  }
  E.M = M; E.X = X; E.alto = alto; E.W = W; E.H = H;
  var bar = $('.barra').offsetHeight, lado = parseFloat(getComputedStyle(tab).paddingLeft), z, zl;
  if (alto) { var dh = Math.min(130, H * .17); z = { x: 12, y: bar + dh, w: W - 24, h: H - bar - dh - 84 }; zl = { x: lado, y: bar + 14, w: W - 2 * lado, h: H - bar - 14 - 84 - 150 }; }
  else { z = { x: W * .3, y: bar + 14, w: W * .7 - 24, h: H - bar - 28 }; zl = { x: lado, y: bar + 22, w: W - 2 * lado, h: H - bar - 22 - (H < 540 ? 78 : 128) }; }
  var k = E.k = Math.min(z.w / M.w, z.h / M.h);
  E.x0 = z.x + (z.w - k * M.w) / 2; E.y0 = z.y + (z.h - k * M.h) / 2;
  E.mundo.style.width = k * M.w + 'px'; E.mundo.style.height = k * M.h + 'px';
  E.piezas.forEach(function (p) { p.el.style.width = 3 * k + 'px'; p.el.style.height = 4 * k + 'px'; });
  var bw = Math.min(zl.w, zl.h * 1.5), C = { x: zl.x + (zl.w - bw) / 2, y: zl.y + (alto ? Math.max(0, (zl.h - bw / 1.5) * .6) : 0), w: bw }, t = tab.getBoundingClientRect(), r = base.getBoundingClientRect();
  E.A = pose({ x: r.left - t.left, y: r.top - t.top, w: r.width }); E.C = pose(C); E.caja = C;
  E.tomo.style.width = bw + 'px'; E.tomo.style.height = bw / 1.5 + 'px';
  nom.style.width = bw + 'px'; nom.style.transform = 'translate(' + C.x + 'px,' + (C.y + bw / 1.5 + 14) + 'px)';
  sec.style.height = (FIN + 1) * H + 'px';
}
/* Dónde tiene que quedar la hoja entera para que el libro doblado calce en la caja r */
function pose(r) { var s = r.w / (6 * E.k); return { s: s, x: r.x - E.X[E.cols - 2] * E.k * s, y: r.y - (MARGEN + 4 + CALLE) * E.k * s }; }
function tramo(p, a, b) { var t = Math.max(0, Math.min(1, (p - a) / (b - a))); return t * t * (3 - 2 * t); }
function giro(x, y, z, r) { return 'translate3d(' + x + 'px,' + y + 'px,' + z + 'px) ' + r + ' translate3d(' + (-x) + 'px,' + (-y) + 'px,' + (-z) + 'px) '; }

/* Tiempos, en pantallas */
var ABRE = [.12, 1.1], DOBLA = [1.45, 2.65], LOMO = [2.65, 3.15], P0 = 3.3, PASO = .5, FIN = P0 + PASO * 7 + .15;
var dichos = $$('.dichos p'), CUANDO = [[.5, 1.05], [1.05, 1.5], [1.5, 2.04], [2.04, 2.66], [2.68, 3.3]],
  /* en teléfono la hoja es de la mitad: el segundo pliegue es el del lomo */ CUANDO_T = [[.5, 1.05], [1.05, 1.5], [1.5, 2.64], [2.64, 3.1], [3.1, 3.65]];
var it = $('.in-t'), ib = $('.in-b'), ge = $('.gesto'), nom = $('.nombres'), ya = $('.ya'), avance = $('.avance'), par = -1;

function hoja(u, P) {   /* u = 0 hoja extendida, u = 1 libro */
  var k = E.k, X = E.X, an = E.cols > 2, g1 = an ? tramo(u, .02, .5) : 0, g2 = an ? tramo(u, .5, .98) : tramo(u, .05, .95), mov = tramo(u, .58, 1);
  E.piezas.forEach(function (q) {
    var t = '', som = 0, izq = an && q.c < 2;
    if (q.f === 0) { t += giro(0, (MARGEN + 4 + CALLE / 2) * k, -1.5, 'rotateX(' + 180 * g2 + 'deg)'); som = Math.sin(Math.PI * g2); }
    if (izq) { t += giro((X[1] + 3 + CALLE / 2) * k, 0, -.5, 'rotateY(' + -180 * g1 + 'deg)'); som = Math.max(som, Math.sin(Math.PI * g1)); }
    q.el.style.transform = t + 'translate(' + X[q.c] * k + 'px,' + (MARGEN + q.f * (4 + CALLE)) * k + 'px)';
    q.el.style.setProperty('--sombra', (som * .4).toFixed(3)); q.a.inert = u > .02 && (q.f === 0 || izq);
  });
  E.mundo.style.transform = 'translate(' + (E.x0 + (P.x - E.x0) * mov) + 'px,' + (E.y0 + (P.y - E.y0) * mov) + 'px) scale(' + (1 + (P.s - 1) * mov) + ')';
  E.fondo.style.opacity = 1 - tramo(u, 0, .12);
}
function libro(t) {
  var C = E.caja, v = Math.max(0, Math.min(7, (t - P0) / PASO)), n = Math.floor(v), g = n + tramo(v - n, .12, .78), lomo = tramo(t, LOMO[0], LOMO[1]), abierto = Math.min(1, g);
  E.tomo.style.transform = 'translate(' + (C.x - C.w / 4 * lomo * (1 - abierto)) + 'px,' + C.y + 'px)';
  E.hojas.forEach(function (h, i) {
    var a = i === 7 ? (lomo < 1 ? -180 - 180 * lomo : 0) : -180 * Math.max(0, Math.min(1, g - i)), f = -a / 180, enZ = i === 7 && lomo < 1 ? -9 : f > .5 ? i * .8 : (8 - i) * .8;
    h.el.style.transform = 'translateZ(' + enZ + 'px) rotateY(' + a + 'deg)';
    h.el.style.setProperty('--sombra', (Math.sin(Math.PI * Math.min(1, f % 1.0001)) * .3).toFixed(3));
    var cerca = i === 7 ? lomo < 1 || g > 5.9 : Math.abs(i + .5 - g) < 1.6; h.el.style.visibility = cerca ? '' : 'hidden';
    h.fr.inert = Math.round(g) !== i || lomo < 1; h.dr.inert = Math.round(g) !== i + 1;
  });
  var q = Math.round(g); if (q !== par) nombres(q);
  var op = q < 1 ? 0 : 1 - Math.min(1, Math.abs(g - q) * 4); nom.style.opacity = op; nom.style.visibility = op < .05 ? 'hidden' : '';
}
function nombres(q) {
  par = q; if (q < 1) return; var a = PAG[2 * q], b = PAG[2 * q + 1];
  nom.innerHTML = (a === b ? [[a, 'solo']] : [[a, ''], [b, 'der']]).map(function (x) { var r = $('#trabajos .it a[href="#' + x[0] + '"] .rot'); return '<a class="' + x[1] + '" href="#' + x[0] + '"><b>' + $('b', r).innerHTML + '</b><span>' + $('span', r).innerHTML + '</span></a>'; }).join('');
}
function pintar(t) {
  var doblada = t >= LOMO[0]; E.mundo.style.visibility = doblada ? 'hidden' : ''; E.tomo.style.visibility = doblada ? '' : 'hidden';
  if (doblada) libro(t); else { hoja(t < 1.3 ? 1 - tramo(t, ABRE[0], ABRE[1]) : lin(t, DOBLA[0], DOBLA[1]), t < 1.3 ? E.A : E.C); nom.style.visibility = 'hidden'; E.hojas.forEach(function (h) { h.el.style.visibility = 'hidden'; }); }
  var o = 1 - tramo(t, .08, .38); [it, ib, ge].forEach(function (n) { n.style.opacity = o; n.style.visibility = o < .03 ? 'hidden' : ''; if (n !== ge) n.style.transform = 'translateY(' + -40 * (1 - o) + 'px)'; });
  dichos.forEach(function (p, i) { var c = (E.alto ? CUANDO_T : CUANDO)[i], a = tramo(t, c[0], c[0] + .1) * (1 - tramo(t, c[1] - .07, c[1])); p.style.opacity = a; p.style.transform = 'translateY(' + (E.alto ? 0 : -50) + '%) translateY(' + (1 - a) * (t < (c[0] + c[1]) / 2 ? 26 : -26) + 'px)'; });
  ya.style.opacity = tramo(t, .4, .6); ya.style.visibility = t < .42 ? 'hidden' : ''; avance.style.transform = 'scaleX(' + Math.min(1, t / FIN) + ')';
}
function lin(p, a, b) { return Math.max(0, Math.min(1, (p - a) / (b - a))); }

var pos = 0, raf = 0, antes = 0;
function meta() { return Math.max(0, Math.min(FIN + .2, -sec.getBoundingClientRect().top / E.H)); }
function visible() { return raiz.dataset.vista !== 'proyecto'; }
function cuadro(a) {
  raf = 0; if (!visible()) return; var dt = Math.min(3, (a - antes) / 16.67) || 1, m = meta(), d = m - pos; antes = a;
  pos = Math.abs(d) < .0008 || Math.abs(d) > 1.6 ? m : pos + d * (1 - Math.pow(tactil ? .6 : .82, dt)); pintar(pos); if (pos !== m) mueve();
}
function mueve() { if (!raf) { if (!antes || performance.now() - antes > 100) antes = performance.now(); raf = requestAnimationFrame(cuadro); } }
addEventListener('scroll', mueve, { passive: true });
function rehacer() { if (!visible()) return; armar(); par = -1; pos = meta(); pintar(pos); }
addEventListener('resize', function () { if (tab.clientWidth !== E.W || Math.abs(tab.clientHeight - E.H) > 3) rehacer(); });
addEventListener('hashchange', function () { requestAnimationFrame(function () { if (visible()) rehacer(); }); });
$('#abrir-hoja').addEventListener('click', function () { scrollTo({ top: sec.offsetTop + E.H * 1.25, behavior: 'smooth' }); });
/* Desde la hoja, ir a una sección es un salto: no obliga a ver todo el recorrido a la rápida. */
document.addEventListener('click', function (e) { var a = e.target.closest('a[href^="#"]'); if (!a || !visible() || meta() >= FIN + .15) return; raiz.style.scrollBehavior = 'auto'; setTimeout(function () { raiz.style.scrollBehavior = ''; }, 120); }, true);
armar(); pos = meta(); pintar(pos);
if (document.fonts) document.fonts.ready.then(rehacer);
})();
