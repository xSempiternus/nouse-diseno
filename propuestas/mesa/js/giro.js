/* Mesa giratoria. El desplazamiento de la página mueve dos cosas: primero la cámara (de la mesa entera a tu puesto)
   y después el giro (un trabajo por parada). Todo sale de una sola posición, así que funciona igual hacia adelante y hacia atrás. */
window.GIRO = ({ mesa, tabla, obras, quieto, chico, alCambiar }) => {
  const $ = q => tabla.querySelector(q), intro = $('.apertura'), info = $('.llega-t'), centro = $('.centro'), recorrido = tabla.parentElement;
  const N = obras.length + 1, PASO = Math.PI * 2 / N, limite = (x, a, b) => Math.max(a, Math.min(b, x)), mezcla = (a, b, t) => a + (b - a) * t;
  /* En pantallas táctiles la mesa no usa el desplazamiento del navegador: el impulso propio del teléfono la hacía volar.
     La posición la lleva yv y solo la mueven el dedo y el resorte de abajo. */
  const tactil = matchMedia('(hover:none) and (pointer:coarse)').matches; let yv = 0;
  const Y = () => tactil ? yv : mesa.scrollTop, ponY = v => { if (tactil) yv = limite(v, 0, S0 + S * (N - 1)); else mesa.scrollTop = v; };
  const suave = t => { t = limite(t, 0, 1); return t * t * (3 - 2 * t); };

  /* ---- servir la mesa ---- */
  tabla.insertAdjacentHTML('afterbegin', '<svg class="fondo" aria-hidden="true"><circle class="disco"/></svg>');
  const disco = $('.disco');
  const im = (s, c) => `<img${c ? ` class="${c}"` : ''} src="${s}" alt="" draggable="false" decoding="async">`;
  const platos = obras.map((o, i) => {
    const m = o.mini, p = o.p.find(x => x.s === m.s) || {}, a = document.createElement('a'), k = Math.sqrt(m.w * m.h);
    a.className = 'pieza-obra'; a.href = '#/' + o.id; a.dataset.id = o.id; a.draggable = false; a.setAttribute('aria-label', `${o.titulo}. ${o.que}`);
    a.innerHTML = `<span class="pieza${p.redonda || /papachago/.test(m.s) ? ' redonda suelta' : ''}${p.suelta || /giganton/.test(m.s) ? ' suelta' : ''}${p.cabe ? ' cabe' : ''}">${im(m.s, p.noche && 'de-dia')}${p.noche ? im(p.noche, 'de-noche') : ''}</span>`;
    return { a, w: m.w / k, h: m.h / k, i };
  });
  const vacio = document.createElement('a'); vacio.className = 'pieza-obra puesto'; vacio.href = '#/contacto'; vacio.textContent = 'El tuyo';
  platos.push({ a: vacio, w: .95, h: .95, i: N - 1 });
  /* el nombre de cada trabajo va escrito en el borde, siguiendo la curva */
  const letreros = [];
  obras.forEach((o, i) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'canto-t'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = `<path id="cv${i}" fill="none"/><text text-anchor="middle"><textPath href="#cv${i}" startOffset="50%">${o.titulo.replace('&', '&amp;')}</textPath></text>`;
    letreros.push({ s, i, k: Math.min(1, 19 / o.titulo.length) });
  });
  for (const l of letreros) tabla.insertBefore(l.s, intro);
  for (const p of platos) tabla.insertBefore(p.a, intro);

  /* ---- medidas ---- */
  let W, H, G, S0 = 1, S = 1;
  function mide() {
    W = tabla.clientWidth; H = tabla.clientHeight; const bajo = H < 420 && W > H, m = chico.matches && !bajo;
    if (m) {
      const alto = intro.offsetTop + intro.offsetHeight, rd = Math.min(.47 * W, Math.max((W < 701 ? .36 : .26) * W, (H - alto - 24) / 2)), s1 = Math.min(.66 * W, .38 * H);
      G = { r0: rd * .8, x0: W / 2, y0: Math.max(alto + rd + 10, H - rd - 10), d0: rd, r1: (s1 * 1.02) / PASO, y1: .57 * H, s1, sep: .055 };
    } else if (bajo) {   /* teléfono acostado: el texto a un lado y la pieza al otro */
      const rd = Math.min(.47 * H, .2 * W), s1 = .66 * H;
      G = { r0: rd * .8, x0: W - rd - 24, y0: H * .5, d0: rd, r1: s1 * 1.05 / PASO, x1: W * .7, libreX: W * .46, y1: .47 * H, s1, sep: .04 };
      tabla.style.setProperty('--disco0', rd * 2 + 54 + 'px');
    } else {
      const rd = Math.min(.465 * H, .27 * W), s1 = Math.min(.4 * H, .3 * W);
      G = { r0: rd * .8, x0: W - rd - Math.max(34, W * .035), y0: H * .5, d0: rd, r1: s1 / PASO, y1: .61 * H, s1, sep: .042 };
      tabla.style.setProperty('--disco0', rd * 2 + Math.max(34, W * .035) + 30 + 'px');
    }
    G.x1 ??= W / 2; G.s0 = G.r0 * .3; G.d1 = G.r1 + G.s1 * .63 + H * .075;
    S0 = H * .95; S = m ? H * .5 : H * .46;
    recorrido.style.height = tactil ? '100%' : S0 + S * (N - 1) + H + 'px';
    for (const p of platos) { p.a.style.setProperty('--pw', p.w * G.s1 + 'px'); p.a.style.setProperty('--ph', p.h * G.s1 + 'px'); }
    const rt = G.d1 - H * .032, ang = PASO * .98, f = Math.min(H * .036, G.s1 * .1);
    for (const l of letreros) {
      const x = rt * Math.sin(ang), y = rt * (Math.cos(ang) - 1);
      l.s.firstChild.setAttribute('d', `M${-x} ${y}A${rt} ${rt} 0 0 0 ${x} ${y}`); l.s.lastChild.setAttribute('font-size', f * l.k);
    }
    G.rt = rt;
  }

  /* ---- un cuadro ---- */
  let pos = 0, vel = 0, vaiven = 0, vv = 0, libre = 0, vLibre = 0, entrada = quieto() ? 0 : 1, indice = -2, dentro = null, raf = 0, antes = 0, calma = 1, vy = 0;
  const parada = () => (pos - S0) / S;
  function pinta() {
    let z = suave(pos / S0); if (quieto()) z = z > .5 ? 1 : 0;
    const zz = z * z, giro = limite(parada(), 0, N - 1) - (1 - z) * 6 + (libre - entrada * entrada * entrada * 9) * (1 - z);
    const R = Math.exp(mezcla(Math.log(G.r0), Math.log(G.r1), z)), D = Math.exp(mezcla(Math.log(G.d0), Math.log(G.d1), z)), s = mezcla(G.s0, G.s1, zz) / G.s1;
    const X = mezcla(G.x0, G.x1, suave(z * 1.25)), Yc = mezcla(G.y0 + G.r0, G.y1, z) - R;
    const b = mezcla(5, 11, z); disco.setAttribute('cx', X); disco.setAttribute('cy', Yc); disco.setAttribute('r', D + b / 2); disco.style.strokeWidth = b;
    centro.style.transform = `translate(${X}px,${mezcla(G.y0, Yc, z)}px)`;
    const ver = (n, o) => { n.style.opacity = o; n.style.visibility = o < .02 ? 'hidden' : ''; };
    ver(intro, 1 - suave(z * 2.6)); ver(centro, 1 - suave(z * 3)); ver(info, suave((z - .72) / .26) * calma);
    for (const p of platos) {
      let d = p.i - giro; d -= Math.round(d / N) * N;
      const cerca = z * Math.max(0, 1 - Math.abs(d)), t = d * PASO + G.sep * z * Math.tanh(d * 1.8);
      const r = R * (p.i % 2 ? mezcla(.62, 1, suave(z * 1.5)) : 1), x = X + r * Math.sin(t), y = Yc + r * Math.cos(t), e = s * mezcla(1, .78 + .22 * suave(cerca), z);
      const lejos = G.s1 * e, fuera = x < -lejos || x > W + lejos || y < -lejos || y > H + lejos;
      p.a.style.visibility = fuera ? 'hidden' : '';
      if (G.libreX) p.a.style.opacity = 1 - z * (1 - suave((x - lejos * .5 - G.libreX + 40) / 60));   /* no tapar el texto */
      if (!fuera) p.a.style.transform = `translate(${x - p.w * G.s1 / 2}px,${y - p.h * G.s1 / 2}px) rotate(${-t * 57.2958 + vaiven * (.6 + (p.i * 7 % 5) / 6)}deg) scale(${e})`;
    }
    for (const l of letreros) {
      let d = l.i - giro; d -= Math.round(d / N) * N; const t = d * PASO, rr = G.rt * D / G.d1, x = X + rr * Math.sin(t), y = Yc + rr * Math.cos(t);
      l.s.style.visibility = z < .5 || Math.abs(x - W / 2) > W * .5 + G.s1 * 1.2 || y < 0 || x < (G.libreX || -1e4) + 60 ? 'hidden' : ''; l.s.style.opacity = suave((z - .6) / .4) * suave((Math.abs(d) - .15) / .6);
      l.s.style.transform = `translate(${x}px,${y}px) rotate(${-t * 57.2958}deg) scale(${D / G.d1})`;
    }
    window.FONDO?.mueve(z, giro, X, Yc, D);
    const nuevo = z < .5 ? -1 : limite(Math.round(parada()), 0, N - 1);
    if (nuevo !== indice && calma > .5) { const lado = Math.sign(nuevo - indice); indice = nuevo; platos.forEach(p => p.a.classList.toggle('frente', p.i === nuevo)); cuenta(nuevo, lado); alCambiar(nuevo); }
    if (dentro !== z > .5) { dentro = z > .5; intro.inert = centro.inert = dentro; info.inert = !dentro; }
  }
  const h2 = info.querySelector('h2'), fr = info.querySelector('p'), bt = info.querySelector('.botones'), wsp = $('.apertura .linea').href;
  function cuenta(i, lado) {
    const o = obras[i]; mesa.style.setProperty('--tono', o ? o.color[2] : '#28602a'); if (i < 0) return;
    h2.textContent = o ? o.titulo : 'Aquí hay lugar para el tuyo';
    fr.textContent = o ? o.frase : 'Cuéntanos qué necesitas. Responde Nous, por WhatsApp o por teléfono.';
    bt.innerHTML = o ? `<a class="boton" href="#/${o.id}">Ver este trabajo</a>` : `<a class="boton" href="${wsp}" rel="noopener">Escribir por WhatsApp</a> <a class="boton linea" href="tel:+56977400404">Llamar</a>`;
    if (!quieto()) [h2, fr].forEach((n, k) => n.animate([{ opacity: 0, transform: `translateX(${lado * (46 - k * 18)}px) rotate(${lado * -1.6}deg)` }, { opacity: 1, transform: 'none' }], { duration: 420 + k * 90, easing: 'cubic-bezier(.15,.75,.2,1)' }));
  }

  /* ---- movimiento: sigue al desplazamiento con un poco de inercia; al frenar, las piezas se mecen ---- */
  let meta = null, tocando = false, reposo = 0, sentido = 0, ultimoTop = 0;
  const despierta = () => { if (!raf) { antes = performance.now(); raf = requestAnimationFrame(cuadro); } };
  function cuadro(ahora) {
    const dt = Math.min(3, (ahora - antes) / 16.67) || 1; antes = ahora; raf = 0;
    if (tactil && meta !== null) {   /* resorte: parte con la velocidad del dedo, frena sin rebotar y nunca supera un tope */
      for (let q = dt; q > 0; q -= .5) { const h = Math.min(.5, q); vy += ((meta - yv) * .02 - vy * .275) * h; vy = limite(vy, -S * .16, S * .16); yv += vy * h; }
      if (Math.abs(meta - yv) < .6 && Math.abs(vy) < .4) { yv = meta; meta = null; vy = 0; }
    } else if (meta !== null) { const d = meta - mesa.scrollTop, a = Math.sign(d) * Math.min(Math.abs(d), Math.max(1, Math.abs(d) * .11 * dt)); mesa.scrollTop += a; if (Math.abs(meta - mesa.scrollTop) < 1.5) { mesa.scrollTop = meta; meta = null; } }
    const dif = Y() - pos, paso = quieto() || tactil ? dif : dif * (1 - Math.pow(.8, dt)); pos += paso; if (Math.abs(dif) < .3) pos = Y();
    if (!agarre) { libre += vLibre * dt; vLibre *= Math.pow(.965, dt); if (Math.abs(vLibre) < .0006) vLibre = 0; }
    if (entrada > 0) entrada = Math.max(0, entrada - .012 * dt);
    vel = paso / S / dt + vLibre * .6 + entrada * entrada * .2;
    if (tactil) calma = limite(calma + (meta !== null && Math.abs(meta - yv) > S * 1.6 ? -.12 : .1) * dt, 0, 1);
    if (quieto()) vaiven = 0; else { vv += (limite(-vel * (tactil ? 34 : 60), tactil ? -4 : -11, tactil ? 4 : 11) - vaiven) * .09 * dt; vv *= Math.pow(.84, dt); vaiven += vv * dt; }
    pinta();
    if (meta !== null || Math.abs(dif) > .3 || vLibre || entrada > 0 || Math.abs(vaiven) > .03 || Math.abs(vv) > .03 || agarre || calma < 1) despierta(); else if (vaiven) { vaiven = vv = 0; pinta(); }
  }
  function va(x, seco) {
    x = limite(x, 0, S0 + S * (N - 1)); clearTimeout(reposo);
    if (seco || quieto()) { meta = null; ponY(x); pos = Y(); ultimoTop = pos; vaiven = vv = vy = 0; calma = 1; return pinta(); }
    meta = x; despierta();
  }
  const irA = (i, seco) => va(i < 0 ? 0 : S0 + S * limite(i, 0, N - 1), seco);
  /* al soltar, la mesa termina de girar hasta la parada que sigue en ese sentido */
  function asienta() {
    if (tocando || agarre || meta !== null) return; const y = mesa.scrollTop;
    const cercano = (a, l) => { const f = (y - a) / l, b = Math.floor(f), r = f - b; return b + (sentido > 0 ? (r > .12 ? 1 : 0) : sentido < 0 ? (r > .88 ? 1 : 0) : Math.round(r)); };
    const x = y < S0 ? cercano(0, S0) * S0 : S0 + S * limite(cercano(S0, S), 0, N - 1); if (Math.abs(x - y) > 2) va(x);
  }
  const espera = () => { clearTimeout(reposo); reposo = setTimeout(asienta, 140); };
  if (!tactil) mesa.addEventListener('scroll', () => { const y = mesa.scrollTop; if (meta === null) { if (Math.abs(y - ultimoTop) > .5) sentido = Math.sign(y - ultimoTop); espera(); } ultimoTop = y; despierta(); }, { passive: true });
  mesa.addEventListener('wheel', () => { meta = null; }, { passive: true });
  if (!tactil) mesa.addEventListener('touchstart', () => { tocando = true; meta = null; }, { passive: true });
  if (!tactil) for (const n of ['touchend', 'touchcancel']) mesa.addEventListener(n, () => { tocando = false; espera(); }, { passive: true });

  /* ---- girar con la mano ---- */
  let agarre = null, arrastro = false;
  const angulo = e => { const b = tabla.getBoundingClientRect(); return Math.atan2(e.clientX - b.left - G.x0, e.clientY - b.top - G.y0); };
  if (!tactil) tabla.addEventListener('pointerdown', e => { arrastro = false; if (e.button || e.target.closest('.boton,.centro')) return; meta = null; vLibre = 0; agarre = { x: e.clientX, y: e.clientY, top: mesa.scrollTop, an: angulo(e), v: 0, u: e.clientX, id: e.pointerId, zona: e.target.closest('.disco,.pieza-obra') }; });
  addEventListener('pointermove', e => {
    if (!agarre || e.pointerId !== agarre.id) return; const dx = e.clientX - agarre.x;
    if (!arrastro) { if (Math.hypot(dx, e.clientY - agarre.y) < 7) return; if (!dentro && !agarre.zona) { agarre = null; return; } arrastro = true; tabla.classList.add('girando'); agarre.an = angulo(e); agarre.x = agarre.u = e.clientX; return; }
    if (dentro) { const k = S / (G.r1 * PASO); mesa.scrollTop = agarre.top - (e.clientX - agarre.x) * k * 1.15; agarre.v = agarre.v * .6 + (agarre.u - e.clientX) * .4; agarre.u = e.clientX; }
    else { const a = angulo(e); let d = a - agarre.an; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; libre -= d / PASO; agarre.v = agarre.v * .6 - d / PASO * .4; agarre.an = a; }
    despierta();
  });
  const suelta = e => {
    if (!agarre || e.pointerId !== agarre.id) return; const g = agarre; agarre = null; tabla.classList.remove('girando'); if (!arrastro) return espera();
    if (!dentro) { vLibre = limite(g.v, -.6, .6); return despierta(); }
    const k = S / (G.r1 * PASO), f = (mesa.scrollTop + g.v * k * 9 - S0) / S; sentido = 0; irA(Math.max(0, Math.round(f)));
  };
  addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);

  /* ---- con el dedo: un gesto, un trabajo. La pieza va pegada al dedo; uno fuerte avanza dos ---- */
  let dedo = null;
  if (tactil) {
    tabla.addEventListener('pointerdown', e => {
      if (!e.isPrimary) return; arrastro = false; vLibre = 0;
      dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, modo: '', base: meta === null ? indice : Math.round(limite(parada(), -1, N - 1)), rastro: [], zona: e.target.closest('.disco,.pieza-obra') };
      if (meta !== null && Math.abs(meta - yv) < S * 1.4) dedo.base = Math.round((meta - S0) / S);
      if (yv < S0 * .5 && meta === null) dedo.base = -1; dedo.base = limite(dedo.base, -1, N - 1);
    });
    addEventListener('pointermove', e => {
      const g = dedo; if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (!g.modo) {
        if (Math.hypot(dx, dy) < 9) return; const lado = Math.abs(dx) > Math.abs(dy);
        g.modo = !dentro && lado ? (g.zona ? 'disco' : 'nada') : lado ? 'x' : 'y'; if (g.modo === 'nada') return;
        arrastro = true; meta = null; vy = 0; g.x = e.clientX; g.y = e.clientY; g.y0 = yv; g.an = angulo(e); g.v = 0; return;
      }
      if (g.modo === 'nada') return;
      if (g.modo === 'disco') { const a = angulo(e); let d = a - g.an; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; libre -= d / PASO; g.v = g.v * .6 - d / PASO * .4; g.an = a; return despierta(); }
      const p = g.modo === 'x' ? -dx / (G.r1 * PASO) : -dy / (H * .42);   /* en trabajos */
      const a = g.base < 0 ? 0 : S0 + S * (g.base - 2), b = g.base < 0 ? S0 : S0 + S * (g.base + 2);
      ponY(limite(g.y0 + p * (g.base < 0 || (g.base === 0 && p < 0) ? S0 * .8 : S), a, b));
      g.rastro.push([e.timeStamp, p]); while (g.rastro.length > 2 && e.timeStamp - g.rastro[0][0] > 90) g.rastro.shift(); g.p = p;
      despierta();
    });
    const alza = e => {
      const g = dedo; if (!g || e.pointerId !== g.id) return; dedo = null;
      if (!g.modo || g.modo === 'nada') return;
      if (g.modo === 'disco') { vLibre = limite(g.v, -.22, .22); return despierta(); }
      const r = g.rastro, u = r[r.length - 1], v = r.length > 1 && e.timeStamp - u[0] < 60 ? (u[1] - r[0][1]) / Math.max(16, u[0] - r[0][0]) * 1000 : 0, p = g.p || 0;   /* trabajos por segundo */
      let n = 0; if (Math.abs(v) > .7) n = Math.sign(v) === Math.sign(p) ? Math.sign(v) * Math.max(1, Math.round(Math.abs(p))) : 0; else if (Math.abs(p) > .22) n = Math.sign(p) * Math.max(1, Math.round(Math.abs(p)));
      if (Math.abs(v) > 6 && Math.abs(n) === 1 && g.base >= 0) n *= 2;
      n = limite(n, -2, 2); vy = limite(v * S / 60, -S * .06, S * .06);
      irA(g.base < 0 ? (n > 0 ? 0 : -1) : g.base === 0 && n < 0 ? -1 : Math.max(0, g.base + n));
    };
    addEventListener('pointerup', alza); addEventListener('pointercancel', alza);
  }
  tabla.addEventListener('dragstart', e => e.preventDefault());
  mesa.addEventListener('click', e => {
    if (arrastro) { arrastro = false; e.preventDefault(); e.stopPropagation(); return; }
    const a = e.target.closest('.pieza-obra'); if (!a) return; const p = platos.find(x => x.a === a);
    if (!dentro || p.i !== indice) { e.preventDefault(); e.stopPropagation(); irA(p.i); }
  }, true);
  centro.addEventListener('click', () => irA(0));
  tabla.addEventListener('focusin', e => { const a = e.target.closest('.pieza-obra'); if (a && a.matches(':focus-visible')) irA(platos.find(x => x.a === a).i); });

  mide(); pinta(); if (entrada) despierta();
  let ancho = W, altura = H;
  const reacomoda = e => { if (e?.type === 'resize' && tabla.clientWidth === ancho && Math.abs(tabla.clientHeight - altura) < 4) return; const i = indice; mide(); ancho = W; altura = H; if (i >= 0) irA(i, true); else pinta(); };
  addEventListener('resize', reacomoda); document.fonts?.ready.then(reacomoda);
  return { va, irA, plato: id => platos.find(p => p.a.dataset.id === id)?.a, indice: () => indice, y: Y, N };
};
