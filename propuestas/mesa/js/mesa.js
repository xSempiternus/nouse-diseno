(() => {
  const { tipos, obras } = window.NOUS, quieto = window.OBRAS.quieto;
  const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], raiz = document.documentElement;
  const mesa = $('#mesa'), tabla = $('#tabla'), obra = $('#obra'), cab = $('#cab'), pasoNav = $('#paso');
  const chico = matchMedia('(max-width:700px),(max-width:1000px) and (orientation:portrait)');
  const TITULO = document.title, esc = t => t.replace(/&/g, '&amp;');

  /* ---------- modo ---------- */
  const bm = $('#modo');
  const rotulaModo = () => { bm.lastElementChild.textContent = raiz.dataset.modo === 'noche' ? 'claro' : 'oscuro'; };
  bm.addEventListener('click', () => { raiz.dataset.modo = raiz.dataset.modo === 'noche' ? 'dia' : 'noche'; try { localStorage.setItem('nous-mesa-modo', raiz.dataset.modo); } catch (e) {} rotulaModo(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => { let g; try { g = localStorage.getItem('nous-mesa-modo'); } catch (x) {} if (!g) { raiz.dataset.modo = e.matches ? 'noche' : 'dia'; rotulaModo(); } });
  rotulaModo();

  /* ---------- la mesa giratoria (js/giro.js) y los tipos de trabajo ---------- */
  const barra = $('#barra ul'), adelante = $('#adelante'), atras = $('#atras');
  barra.innerHTML = tipos.map(t => `<li><button type="button" data-z="${t.id}">${t.nombre}</button></li>`).join('');
  function marca(i) {
    adelante.disabled = i === obras.length; atras.hidden = i < 0; const t = obras[i]?.tema;
    barra.querySelectorAll('button').forEach(b => { if (b.dataset.z === t) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  const giro = window.GIRO({ mesa, tabla, obras, quieto, chico, alCambiar: marca }), va = giro.va;
  barra.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) giro.irA(obras.findIndex(o => o.tema === b.dataset.z)); });
  adelante.addEventListener('click', () => giro.irA(giro.indice() + 1)); atras.addEventListener('click', () => giro.irA(giro.indice() - 1));
  let vista = 'mesa';
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && vista === 'obra') { location.hash = desde; return; }
    if (vista !== 'mesa' || e.altKey || e.ctrlKey || e.metaKey) return;
    const i = giro.indice(), x = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, PageDown: i + 3, PageUp: i - 3, Home: -1, End: obras.length }[e.key];
    if (x !== undefined) { e.preventDefault(); giro.irA(x); }
  });

  /* ---------- tomar una pieza: la mesa se despeja ---------- */
  let desmonta = null, turno = 0, desde = '#/', tocada = null;
  const lugares = {};
  tabla.addEventListener('click', e => { const b = e.target.closest('.llega-t a[href^="#/"]'); tocada = e.target.closest('.pieza-obra') || (b && giro.plato(b.hash.slice(2))) || null; });
  function aparta(centroN, vuelta) {
    const c = centroN.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2, v = chico.matches;
    for (const n of tabla.children) {
      if (!n.matches('.pieza-obra')) { n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: vuelta ? 420 : 300, direction: vuelta ? 'reverse' : 'normal', fill: vuelta ? 'none' : 'none' }); continue; }
      const r = n.getBoundingClientRect(); if (n === centroN || r.right < -200 || r.left > innerWidth + 200 || r.bottom < -200 || r.top > innerHeight + 200) continue;
      const dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy;
      const horizontal = v ? Math.abs(dx) > Math.abs(dy) * 1.4 : Math.abs(dx) > Math.abs(dy) * .8;
      const X = horizontal ? (dx < 0 ? -r.right - 60 : innerWidth - r.left + 60) : 0, Y = horizontal ? 0 : (dy < 0 ? -r.bottom - 60 : innerHeight - r.top + 60);
      const k = [{ translate: '0px 0px' }, { translate: `${X}px ${Y}px` }]; if (vuelta) k.reverse();
      n.animate(k, { duration: vuelta ? 460 : 560, easing: vuelta ? 'cubic-bezier(.15,.7,.2,1)' : 'cubic-bezier(.6,0,.35,1)' });
    }
  }
  function abre(o, vuela) {
    const mio = ++turno, de = vuela ? tocada : null, orig = de?.querySelector('.pieza:not([hidden])').getBoundingClientRect();
    desmonta?.(); obra.scrollTop = 0; desmonta = window.OBRAS.monta(obra, o); pasa(o);
    for (const n of [obra, cab, pasoNav]) { n.style.setProperty('--c', o.color[0]); n.style.setProperty('--ct', o.color[1]); n.style.setProperty('--ca', o.color[2]); }
    document.title = `${o.titulo}. Nous Diseño`; obra.focus({ preventScroll: true });
    if (!de) { obra.classList.remove('llega'); return; }
    aparta(de); de.style.visibility = 'hidden'; obra.classList.add('llega');
    const h = [...obra.querySelectorAll('[data-heroe]')].find(x => x.getClientRects().length) || obra.querySelector('.pag.der');
    if (h) {
      const r = h.getBoundingClientRect();
      if (r.top < innerHeight * .9) h.animate([{ transformOrigin: '0 0', transform: `translate(${orig.left - r.left}px,${orig.top - r.top}px) scale(${orig.width / r.width})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 640, easing: 'cubic-bezier(.5,0,.15,1)' });
    }
    setTimeout(() => { de.style.visibility = ''; if (mio === turno) obra.classList.remove('llega'); }, 560);
  }
  function pasa(o) {
    const i = obras.indexOf(o), n = obras.length, a = obras[(i + n - 1) % n], b = obras[(i + 1) % n];
    const l = (q, x, t) => { const e = $(q); e.href = '#/' + x.id; e.innerHTML = `<small>${t}</small><span>${esc(x.titulo)}</span>`; };
    l('#ant', a, 'Anterior'); l('#sig', b, 'Siguiente');
  }

  /* ---------- páginas: cada una con su dirección, para que el botón atrás funcione ---------- */
  const paginas = { trabajos: $('#p-trabajos'), nosotros: $('#p-nosotros'), contacto: $('#p-contacto'), obra, mesa };
  const rodillo = v => v === 'mesa' ? giro.y() : paginas[v].scrollTop;
  function ruta(primera) {
    const [id, sub] = location.hash.replace(/^#\/?/, '').split('/'), o = obras.find(x => x.id === id);
    const v = o ? 'obra' : paginas[id] && id !== 'mesa' && id !== 'obra' ? id : 'mesa', antes = vista;
    if (antes !== 'obra') lugares[antes] = rodillo(antes);
    if (v === 'obra' && antes !== 'obra') desde = antes === 'mesa' ? '#/' : '#/trabajos';
    const vuela = v === 'obra' && antes === 'mesa' && tocada && primera !== true && !quieto();
    vista = v; raiz.dataset.vista = v; mesa.inert = v !== 'mesa';
    for (const [k, n] of Object.entries(paginas)) if (k !== 'mesa') n.hidden = k !== v;
    for (const a of $$('.cab-nav [data-p]')) { const si = a.dataset.p === v || (v === 'obra' && a.dataset.p === 'trabajos'); if (si) a.setAttribute('aria-current', a.dataset.p === v ? 'page' : 'true'); else a.removeAttribute('aria-current'); }
    if (v === 'obra') return abre(o, vuela);
    turno++; desmonta?.(); desmonta = null; obra.replaceChildren(); obra.classList.remove('llega');
    for (const n of [cab, pasoNav]) n.removeAttribute('style');
    document.title = v === 'mesa' ? TITULO : `${{ trabajos: 'Trabajos', nosotros: 'Nosotros', contacto: 'Contacto' }[v]}. Nous Diseño`;
    const deObra = antes === 'obra' && primera !== true;
    if (v === 'mesa') {
      if (antes !== 'mesa') va(deObra || antes !== 'mesa' ? lugares.mesa || 0 : 0, true); else if (primera !== true) va(0);
      if (deObra && tocada) { tocada.focus({ preventScroll: true }); if (!quieto()) aparta(tocada, true); }
      return;
    }
    const pg = paginas[v]; pg.scrollTop = deObra ? lugares[v] || 0 : 0;
    if (sub) { const h = document.getElementById('t-' + sub); if (h) { h.scrollIntoView(); h.focus({ preventScroll: true }); return; } }
    if (primera !== true) (deObra && pg.querySelector(`a[href="#/${ultima}"]`) || pg).focus({ preventScroll: true });
  }
  let ultima = '';
  addEventListener('hashchange', e => { ultima = (e.oldURL.split('#/')[1] || '').split('/')[0]; ruta(); }); ruta(true);
})();
