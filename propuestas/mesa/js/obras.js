/* Una escena por tipo de trabajo. Cada función devuelve HTML; `vida` conecta los controles. */
window.OBRAS = (() => {
  const { s, z } = window.NOUS;
  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const hueco = t => esc(t).replace(/\[Nous:[^\]]+\]/g, m => `<span class="hueco">${m}</span>`);

  const ficha = o => `<dl class="ficha">${(o.ficha || []).map(([a, b]) => `<div><dt>${a}</dt><dd>${hueco(b)}</dd></div>`).join('')}</dl>${o.est ? `<p class="est">${o.est}</p>` : ''}`;
  const tema = o => window.NOUS.tipos.find(t => t.id === o.tema);
  const wsp = o => `https://wa.me/56977400404?text=${encodeURIComponent(o ? `Hola, vi el trabajo de ${o.titulo} en su sitio y quiero preguntar por algo parecido.` : 'Hola, vi su sitio y quiero preguntar por un trabajo.')}`;
  /* Todos los trabajos parten igual: nombre, qué es, para quién y qué hizo Nous. */
  const enc = (o, cls = o.titulo.length > 22 || o.titulo.split(' ').some(p => p.length > 12) ? 'largo' : '') => `<header class="cabeza ${cls}"><p class="migas"><a href="#/trabajos">Trabajos</a><span aria-hidden="true">/</span><a href="#/trabajos/${o.tema}">${tema(o).nombre}</a></p><h1>${esc(o.titulo)}</h1><p class="frase">${esc(o.frase)}</p>
    <dl class="quien"><div><dt>Para</dt><dd>${esc(o.para)}</dd></div><div><dt>Qué hizo Nous</dt><dd>${esc(o.hizo)}</dd></div></dl></header>`;
  const relato = (o, t) => `<div class="relato">${[].concat(t || o.texto).map(x => `<p>${hueco(x)}</p>`).join('')}</div>`;
  const cierre = o => `<footer class="cierre">
    <section class="datos"><h2>Datos del trabajo</h2>${ficha(o)}</section>
    <section class="pide"><h2>¿Necesitas algo parecido?</h2><p><a class="boton" href="${wsp(o)}" rel="noopener">Escribir por WhatsApp</a></p><p>Se abre un chat con Nous. También puedes <a href="tel:+56977400404">llamar al +56 9 7740 0404</a>.</p></section></footer>`;

  /* proporción de cada imagen, para recortar sin deformar */
  const dim = src => {
    const m = src.match(/assets\/([^/]+)\//); if (!m) return src.includes('bg-') ? 1500 / 1160 : src.includes('tapas') ? 1000 / 644 : 1800 / 1406;
    return ({ 'libro-oye-gabriela': 1200 / 884, 'revista-sml': 1200 / 766, 'manual-de-estilo': 1000 / 641, 'espacio-del-hombre': 1000 / 639, 'be-good': 1000 / 773, 'galmet-exposiciones': 1000 / 773, giganton: 1200 / 928, 'papachago-new-york': 1200 / 777, 'facup-chile-2023': 1000 / 667 })[m[1]]
      || (m[1] === 'la-foca' ? (/-(09|10|11)-/.test(src) ? 1200 / 873 : /-1[45]-/.test(src) ? 1200 / 884 : 1200 / 777) : 1.5);
  };
  const rec = (src, r = [0, 0, 1, 1], alt = '', extra = '') => {
    const w = r[2] - r[0], h = r[3] - r[1], p = dim(src) * w / h;
    return { p, html: `<span class="rec ${extra}" style="--r:${p.toFixed(4)};--iw:${(100 / w).toFixed(3)}%;--ix:${(-r[0] / w * 100).toFixed(3)}%;--iy:${(-r[1] / h * 100).toFixed(3)}%"><img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async"></span>` };
  };
  const filas = (o, desde = 0) => !o.filas ? '' : `<div class="filas">${o.filas.slice(desde).map(f => `<div class="fila${f.f.length < 2 ? ' sola' : ''}" style="--a:${f.a || 1};--dx:${f.x || 0}">${f.f.map((i, n) => {
    const c = rec(i.s, i.r, i.p ? i.p.replace(/\[[^\]]+\]/g, '').trim() : `${o.titulo}, material ${n + 1}`, 'hoja');
    return `<figure style="--r:${c.p.toFixed(4)}">${c.html}${i.p ? `<figcaption class="pie">${hueco(i.p)}</figcaption>` : ''}</figure>`;
  }).join('')}</div>`).join('')}</div>`;

  /* ------------------------------------------------ libro que se hojea */
  const libro = o => `<div class="banda lado con-heroe">${enc(o)}
    <section class="libro" aria-label="${esc(o.titulo)}, para hojear">
      <div class="libro-cama cerrado"></div>
      <div class="libro-mandos">
        <output aria-live="polite"></output><button class="acc" data-l="ant">Página anterior</button><button class="acc" data-l="sig">Página siguiente</button>
        ${o.tomos.some(t => t.marcas) ? '<button class="acc" data-l="marcas" aria-pressed="false">Ver cómo llega a la imprenta</button>' : ''}
      </div>
      ${o.tomos.length > 1 ? `<p class="elige">Elige otro para verlo por dentro:</p><div class="tomos" role="group" aria-label="Elegir otro">${o.tomos.map((t, i) => `<button data-t="${i}" aria-pressed="false"><img class="hoja" src="${t.tapa}" alt="" width="${Math.round(t.w * 3.4)}" height="${Math.round(t.h * 3.4)}"><span>${t.n}</span></button>`).join('')}</div>` : ''}
    </section></div>
    ${relato(o, [o.texto].concat(o.nota || []))}${filas(o)}`;

  function vidaLibro(raiz, o) {
    const caja = raiz.querySelector('.libro'), cama = caja.querySelector('.libro-cama'), sal = caja.querySelector('output');
    const b = k => caja.querySelector(`[data-l=${k}]`);
    let T, pags, k = 0, girando = false, marcas = false;
    const una = () => matchMedia('(max-width:700px),(max-width:1000px) and (orientation:portrait)').matches;
    const pag = (p, lado) => {
      const d = document.createElement('div'); d.className = `pag ${lado}`;
      if (!p) { d.style.visibility = 'hidden'; return d; }
      if (p.m) d.classList.add(p.m); if (p.sangre) d.classList.add('sangre');
      d.innerHTML = `<img src="${p.s}" alt="${esc(p.alt)}" decoding="async">`; return d;
    };
    const lista = t => {
      const a = [{ s: t.tapa, alt: `Portada${t.n ? ' ' + t.n : ''}` }];
      t.pliegos.forEach((x, i) => Array.isArray(x)
        ? a.push(...x.map(q => ({ s: q, sangre: 1, alt: `Página ${+q.match(/p(\d+)\./)[1]}` })))
        : a.push({ s: x, m: 'mi', alt: `Hoja ${i + 1}, página izquierda` }, { s: x, m: 'md', alt: `Hoja ${i + 1}, página derecha` }));
      return a;
    };
    const fin = () => una() ? pags.length - 1 : T.pliegos.length;
    const izq = n => n ? pags[2 * n - 1] : null, der = n => pags[2 * n];
    function pinta() {
      caja.classList.toggle('una', una());
      cama.classList.toggle('cerrado', !una() && k === 0);
      cama.classList.toggle('con-marcas', marcas);
      cama.replaceChildren();
      if (una()) cama.append(pag(pags[k], 'der'));
      else { cama.append(pag(izq(k), 'izq'), pag(der(k), 'der')); const l = document.createElement('i'); l.className = 'lomo'; cama.append(l); }
      b('ant').disabled = k === 0; b('sig').disabled = k >= fin();
      sal.textContent = !T.pliegos.length ? 'Solo portada' : k === 0 ? 'Portada' : una() ? `Página ${k} de ${fin()}` : `Hoja ${k} de ${fin()}`;
      b('marcas')?.setAttribute('aria-pressed', marcas);
      if (b('marcas')) b('marcas').textContent = marcas ? 'Ver el libro ya cortado' : 'Ver cómo llega a la imprenta';
      const prox = una() ? [pags[k + 1]] : [izq(k + 1), der(k + 1)]; prox.forEach(p => { if (p) new Image().src = p.s; });
    }
    function gira(dir) {
      const n = k + dir; if (girando || n < 0 || n > fin()) return;
      if (marcas || quieto()) { k = n; return pinta(); }
      girando = true;
      const h = document.createElement('div'); h.className = 'hoja-gira';
      const a = Math.min(k, n), c = Math.max(k, n);
      if (una()) h.append(pag(pags[a], 'der'));
      else { const d = pag(izq(c), 'der'); d.classList.add('dorso'); h.append(pag(der(a), 'der'), d); }
      cama.replaceChildren();
      if (una()) cama.append(pag(pags[c], 'der'));
      else cama.append(pag(izq(a), 'izq'), pag(der(c), 'der'));
      cama.append(h); cama.classList.toggle('cerrado', !una() && n === 0);
      const g = ['rotateY(0deg)', 'rotateY(-180deg)']; if (dir < 0) g.reverse();
      const an = h.animate({ transform: g }, { duration: 720, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'forwards' });
      const ya = () => { if (!girando) return; girando = false; k = n; pinta(); };
      an.onfinish = ya; setTimeout(ya, 900);
    }
    function toma(i) {
      T = o.tomos[i]; pags = lista(T); k = 0; marcas = false;
      caja.style.setProperty('--prop', (T.w / T.h).toFixed(4));
      caja.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.t === i)); pinta();
    }
    caja.addEventListener('click', e => {
      const t = e.target.closest('[data-t]'); if (t) return toma(+t.dataset.t);
      const c = e.target.closest('[data-l]')?.dataset.l;
      if (c === 'ant') gira(-1); else if (c === 'sig') gira(1);
      else if (c === 'marcas') { const v = !marcas; if (v && k === 0) { k = una() ? 1 : 1; } marcas = false; pinta(); requestAnimationFrame(() => requestAnimationFrame(() => { marcas = v; cama.classList.toggle('con-marcas', v); b('marcas').setAttribute('aria-pressed', v); b('marcas').textContent = v ? 'Ver el libro ya cortado' : 'Ver cómo llega a la imprenta'; })); }
      else if (e.target.closest('.libro-cama')) { const r = cama.getBoundingClientRect(); gira(k && e.clientX < r.left + r.width * (una() ? .35 : .5) ? -1 : 1); }
    });
    const tecla = e => { if (e.key === 'ArrowRight') gira(1); else if (e.key === 'ArrowLeft') gira(-1); };
    const talla = () => { const m = una(); if (m !== caja.classList.contains('una')) { k = m ? Math.max(0, 2 * k - 1) : Math.ceil(k / 2); pinta(); } };
    addEventListener('keydown', tecla); addEventListener('resize', talla);
    toma(o.inicio || 0);
    return () => { removeEventListener('keydown', tecla); removeEventListener('resize', talla); };
  }

  /* ------------------------------------------------ revista: pila por números */
  const pila = o => `<section class="banda sml con-heroe"><div>${enc(o)}<p class="sml-num" aria-hidden="true"></p><p class="sml-nom" aria-live="polite"></p></div>
    <div class="sml-act"><img class="hoja" data-heroe alt="" width="1000" height="1276"></div>
    <div><p class="elige">Toca un número para ver su portada:</p><ul class="sml-pila" aria-label="Elegir número">${Object.keys(o.numeros).map(n => `<li><button data-n="${n}" aria-pressed="false" aria-label="Número ${n}: ${o.numeros[n]}"><img src="${z('sml-' + n)}" alt="" width="1000" height="1276"></button></li>`).join('')}</ul></div></section>${relato(o)}${filas(o)}`;
  const vidaPila = (r, o) => {
    const pon = n => {
      r.querySelector('.sml-num').textContent = n; r.querySelector('.sml-nom').textContent = `En la portada: ${o.numeros[n]}`;
      const i = r.querySelector('.sml-act img'); i.src = z('sml-' + n); i.alt = `Portada de SML número ${n}, ${o.numeros[n]}`;
      r.querySelectorAll('[data-n]').forEach(b => b.setAttribute('aria-pressed', b.dataset.n === String(n)));
    };
    r.querySelector('.sml-pila').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) pon(b.dataset.n); });
    pon(24);
  };

  /* ------------------------------------------------ identidad: los descartes */
  const lamina = (n, r, q, c, l, t, p, alt) => `<div class="lamina" style="--c:${c};--l:${l}"><div class="papel hoja">${rec(z('vj-' + n), r, alt, 'todo').html}${q ? `<span class="queda" style="clip-path:inset(${q.map(x => x + '%').join(' ')})">${rec(z('vj-' + n), r).html}</span>` : ''}</div><div class="leyenda"><h2>${t}</h2><p>${p}</p></div></div>`;
  const pruebas = o => `<div class="banda corta con-heroe">${enc(o)}<img data-heroe class="hoja" src="${z('vj-final')}" alt="Logo final: una espada que es también balanza, y el nombre Valdés & Jerez" width="1000" height="640"></div>${relato(o, 'Para llegar a un logo se prueban muchos. Aquí están las hojas de trabajo en su orden: las letras, los dibujos y las propuestas, primero en blanco y negro y después en color. Con el botón se borra todo lo descartado.')}
    <div class="pruebas"><div class="fijo"><button class="acc" data-solo aria-pressed="false">Mostrar solo lo elegido</button></div>
    ${lamina(1, [.03, .26, .98, .92], [44.5, 61, 38, 2], '1/9', '9/13', 'Pruebas de letra', 'El mismo nombre en trece letras. La que siguió es Biblioteca Sans.', 'Trece pruebas tipográficas del nombre Valdés & Jerez')}
    ${lamina(2, [.03, .24, .97, .93], [7, 61, 63.8, 23], '4/13', '1/4', 'Pruebas de dibujo', 'Muchas maneras de cruzar una V con una J, y una espada que es también balanza. La espada fue la que quedó.', 'Hoja con pruebas de monogramas V y J y un signo de espada y balanza')}
    ${lamina(3, [.03, .24, .97, .915], [100, 0, 0, 0], '1/8', '8/12', 'Más dibujos', 'Columnas, laureles, mazos y libros. De esta hoja no quedó ninguno.', 'Veinte símbolos jurídicos en negro')}
    ${lamina(4, [.02, .25, .98, .915], [100, 0, 0, 0], '3/11', '11/13', 'Propuestas en blanco y negro', 'Tampoco siguió ninguna de estas.', 'Propuestas de logotipo en blanco y negro')}
    ${lamina(5, [.03, .22, .97, .905], [31, 40.5, 36, 37], '1/10', '10/13', 'Propuestas en color', 'Entra el dorado y vuelve la espada, esta vez con el nombre debajo.', 'Diez contrapropuestas en dorado y gris')}
    </div>
    <section class="final" aria-label="Marca final"><img class="hoja marca-f" src="${z('vj-final')}" alt="Logo final de Valdés & Jerez, dorado y gris" loading="lazy" width="1000" height="640">
    <div class="tarj"><img class="hoja" src="${z('vj-tarjeta-azul')}" alt="Dorso de la tarjeta, azul con la marca" loading="lazy" width="700" height="399"><img class="hoja" src="${z('vj-tarjeta-blanca')}" alt="Frente de la tarjeta" loading="lazy" width="700" height="399"><p class="pie">Tarjetas, 9 × 5 cm.</p></div></section>
    <div class="filas"><div class="fila sola" style="--a:.8;--dx:.2"><figure style="--r:1.5">${rec(s('valdes-y-jerez', 3), [0, 0, 1, 1], 'Tarjetas de presentación', 'hoja').html}</figure></div><div class="fila sola" style="--a:.62;--dx:0"><figure style="--r:1.5">${rec(s('valdes-y-jerez', 4), [0, 0, 1, 1], 'Papelería y volante', 'hoja').html}</figure></div></div>`;
  const vidaPruebas = r => r.querySelector('[data-solo]').addEventListener('click', e => {
    const v = r.querySelector('.pruebas').classList.toggle('solo'); e.target.setAttribute('aria-pressed', v); e.target.textContent = v ? 'Mostrar todas las pruebas' : 'Mostrar solo lo elegido';
  });

  /* ------------------------------------------------ identidad: del fierro a la marca */
  const fierro = o => `<div class="banda corta con-heroe">${enc(o)}<img data-heroe class="hoja" src="${z('yungay-placa')}" alt="Placa negra con el logo de Yungay Histórico en blanco" width="900" height="391"></div>${relato(o, ['El logo sale del edificio. En lo alto de la fachada hay un marco de yeso vacío; calcado en negro y con las iniciales adentro, es el signo.', 'De los balcones, el portón y las rejas salió el resto de los adornos.'])}
    <section class="paso-f"><figure><div class="im"><img src="${z('yungay-fronton')}" alt="Parte alta de la fachada de la casona con un marco ornamental de yeso"></div><figcaption class="pie">La fachada.</figcaption></figure>
    <figure><div class="im"><img src="${z('yungay-fronton-calco')}" alt="La misma fachada con el adorno calcado en negro"></div><figcaption class="pie">El mismo adorno, calcado en negro.</figcaption></figure>
    <figure><div class="im"><img src="${z('yungay-marca')}" alt="Marca Yungay Histórico, casona desde 1924"></div><figcaption class="pie">El logo.</figcaption></figure></section>
    <section class="ornamentos"><p>El calco siguió por toda la fachada hasta juntar más de treinta adornos.</p><img src="${z('yungay-ornamentos')}" alt="Hoja con más de treinta ornamentos calcados en negro" loading="lazy" width="856" height="900"></section>
    <div class="filas"><div class="fila" ><figure style="--r:2.33"><img class="hoja" src="${z('yungay-balcon')}" alt="Reja de balcón con volutas" loading="lazy" style="width:100%"><figcaption class="pie">Balcón.</figcaption></figure><figure style="--r:2.21"><img class="hoja" src="${z('yungay-ovalo')}" alt="Ventana ovalada con fierro forjado" loading="lazy" style="width:100%"><figcaption class="pie">Ventana ovalada.</figcaption></figure></div>
    <div class="fila sola" style="--a:1"><figure style="--r:7.3"><img class="hoja" src="${z('yungay-variantes-b')}" alt="Cuatro versiones descartadas de la marca" loading="lazy" style="width:100%"><figcaption class="pie">Versiones que no siguieron: con el óvalo de la ventana, con las curvas del balcón, solo con las iniciales.</figcaption></figure></div></div>
    <div class="tarjetas">${['negra', 'cafe', 'roja'].map(c => `<img class="hoja" src="${z('yungay-tarjeta-' + c)}" alt="Tarjeta de presentación ${c === 'cafe' ? 'café' : c}" loading="lazy" width="296" height="165">`).join('')}</div><p class="pie">Tarjetas, 9 × 5 cm.</p>
    <div class="filas">
    <div class="fila"><figure style="--r:1.5">${rec(s('yungay-historico', 7), [0, 0, 1, 1], 'Pieza para el ciclo Cenas con Historias', 'hoja').html}<figcaption class="pie">Cenas con Historias.</figcaption></figure><figure style="--r:1.5">${rec(s('yungay-historico', 11), [0, 0, 1, 1], 'Partitura de Debussy firmada con el signo', 'hoja').html}<figcaption class="pie">Música en la casona.</figcaption></figure></div></div>`;

  /* ------------------------------------------------ letrero: la noche del montaje */
  const noche = (src, h, t, alt, op) => `<div class="noche-p"${op ? ` style="--op:${op}"` : ''}><img src="${src}" alt="${alt}" loading="lazy" decoding="async"><div>${h}<p>${t}</p></div></div>`;
  const T = (d, h) => `<time datetime="${d}T${h}">${h}</time>`;
  const letrero = o => `<section class="banda let-ini con-heroe"><img class="g" data-heroe src="${z('giganton-g')}" alt="La letra G del logo de Gigantón, con gorro de cocinero" width="544" height="566">${enc(o)}</section>
    ${relato(o, 'Se montó la noche del 28 de febrero de 2022. Cada foto lleva la hora que guardó la cámara.')}
    <section aria-label="El montaje, foto por foto">
    ${noche(z('giganton-n1'), T('2022-02-28', '21:44'), 'Un papel todavía tapa las letras. El fondo ya está colgado.', 'Un hombre sobre un andamio frente al letrero cubierto con papel', '50% 20%')}
    ${noche(z('giganton-n2'), T('2022-02-28', '22:50'), 'La G y la A tienen su frente puesto. Las demás muestran los puntos de luz.', 'Letrero a medio montar, con parte de las letras en magenta y otras con las luces a la vista', '50% 45%')}
    ${noche(z('giganton-n4'), T('2022-02-28', '23:58'), 'Mismo lugar, una hora después: el nombre completo.', 'Letrero encendido en magenta con una persona sobre el andamio', '50% 45%')}
    ${noche(z('giganton-n5'), T('2022-03-01', '00:08'), 'Sin andamio.', 'Letrero Gigantón encendido, visto desde abajo', '50% 20%')}
    ${noche(z('giganton-final'), '<strong>Encendido</strong>', 'El local de frente.', 'Local completo con el letrero encendido', '50% 25%')}
    </section>
    <div class="let-fin"><div class="fila" style="--a:.86;--dx:.14"><figure style="--r:1.293">${rec(s('giganton', 4), [0, 0, 1, 1], 'Una letra G a medio armar y el andamio frente al letrero', 'hoja').html}<figcaption class="pie">Las letras por dentro, antes de cerrarlas.</figcaption></figure></div>
    <div class="fila"><figure style="--r:1.293">${rec(s('giganton', 1), [0, 0, 1, 1], 'Mascota y logotipo de Gigantón', 'hoja').html}<figcaption class="pie">La mascota.</figcaption></figure><figure style="--r:1.293">${rec(s('giganton', 3), [0, 0, 1, 1], 'Fotomontaje del local con la gráfica', 'hoja').html}<figcaption class="pie">Fotomontaje del local.</figcaption></figure></div>
    <div class="fila sola" style="--a:.5"><figure style="--r:2"><img class="hoja" src="${z('giganton-ticket')}" alt="Ticket de cinco mil pesos con la mascota" loading="lazy" style="width:100%"><figcaption class="pie">Ticket.</figcaption></figure></div></div>`;

  /* ------------------------------------------------ afiche: la foto y la letra */
  const afiche = o => `<div class="banda lado con-heroe">${enc(o)}
    <section class="con-heroe"><div class="afiche-caja es-afiche"><img class="foto" src="${z('quiltro-foto')}" alt="La fotografía completa: el perro, el fondo blanco, el muro y el pasto"><img class="afi" data-heroe src="${z('quiltro')}" alt="Afiche Quiltro, de Herbert Mulanovich, en Galería Metropolitana"></div>
    <div class="afiche-m" role="group" aria-label="Comparar"><button class="acc" data-v="1" aria-pressed="true">Ver el afiche</button><button class="acc" data-v="0" aria-pressed="false">Ver la foto original</button></div></section></div>${relato(o)}
    <div class="filas" style="padding-top:0"><div class="fila" style="--a:1"><figure style="--r:1.318"><img class="hoja" src="${z('quiltro-foto-b')}" alt="El mismo perro, dormido sobre el fondo blanco" loading="lazy" style="width:100%"><figcaption class="pie">Otra toma: dormido.</figcaption></figure><figure style="--r:1.783"><img class="hoja" src="${z('quiltro-foto-c')}" alt="Un perro negro muy cerca de la cámara" loading="lazy" style="width:100%"></figure></div></div>
    <section class="dos"><figure><img class="hoja" src="${z('arte-memoria')}" alt="Afiche Arte Memoria Identidad, concurso de arte contemporáneo de Pedro Aguirre Cerda" loading="lazy" width="1200" height="1855"></figure><div><p style="font-size:1.25rem;line-height:1.42">Para la misma galería, el afiche del 4.º Concurso de Arte Contemporáneo de Pedro Aguirre Cerda. Aquí no hay foto. El dibujo de una plaza vista desde arriba, con sus árboles, sostiene las tres palabras.</p></div></section>`;
  const vidaAfiche = r => r.querySelector('.afiche-m').addEventListener('click', e => {
    const b = e.target.closest('[data-v]'); if (!b) return;
    r.querySelector('.afiche-caja').classList.toggle('es-afiche', b.dataset.v === '1');
    r.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b));
  });

  /* ------------------------------------------------ lugar, pantalla, fotos, sistema */
  const lugar = o => `<div class="banda corta con-heroe">${enc(o)}<img data-heroe class="hoja" src="${z('edh-frontis')}" alt="Entrada del recinto, cubierta con portadas y letras gigantes" width="1800" height="1200"></div>${relato(o)}
    <div class="filas"><div class="fila" style="--a:.8;--dx:.2"><figure style="--r:1"><img class="hoja" src="${s('espacio-del-hombre', 1)}" alt="Una persona con los brazos abiertos en el pasillo forrado de gráfica" loading="lazy" style="width:100%"><figcaption class="pie">El pasillo, con la gráfica también en el suelo.</figcaption></figure></div>
    <div class="fila" style="--a:.9"><figure style="--r:.827"><img class="hoja" src="${z('edh-afiche')}" alt="Afiche de Espacio del Hombre" loading="lazy" style="width:100%"><figcaption class="pie">Afiche.</figcaption></figure><figure style="--r:.667"><img class="hoja" src="${z('edh-pendon')}" alt="Pendón en un poste de la vía pública" loading="lazy" style="width:100%"><figcaption class="pie">Pendón en la calle.</figcaption></figure></div>
    <div class="fila sola" style="--a:.72;--dx:.28"><figure style="--r:1.565">${rec(s('espacio-del-hombre', 4), [0, 0, 1, 1], 'Hoja grande impresa con portadas de SML 22', 'hoja').html}<figcaption class="pie">La portada del número 22, recién impresa.</figcaption></figure></div>
    <div class="fila"><figure style="--r:1.565">${rec(s('espacio-del-hombre', 6), [0, 0, 1, 1], 'Muros exteriores del recinto a lo largo del parque', 'hoja').html}</figure></div></div>`;

  const M = [.122, .125, .876, .755];
  const vistas = { 'web-ewox': [M, M, M, M, M, M], 'web-termoservicios': [M, M, M, M, M, [.085, 0, .915, 1]], 'web-imprenta-los-heroes': [M, [.107, .035, .893, .965], [.095, .035, .905, .965], M, [.095, .035, .905, .965], M] };
  const pantalla = o => `<div class="banda lado con-heroe">${enc(o)}<section class="pant"><div data-heroe class="hoja" id="vista"></div><p class="elige">Toca una sección para verla:</p><ul aria-label="Secciones del sitio">${o.secciones.map((t, i) => `<li><button data-i="${i}" aria-pressed="false">${t}</button></li>`).join('')}</ul></section></div>${relato(o)}`;
  const vidaPantalla = (r, o) => {
    const pon = i => { r.querySelector('#vista').innerHTML = rec(s(o.id, i + 1), vistas[o.id][i], `${o.titulo}: ${o.secciones[i]}`).html; r.querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); };
    r.querySelector('.pant ul').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) pon(+b.dataset.i); }); pon(0);
  };
  const fotos = o => `<div class="banda corta con-heroe">${enc(o)}<img data-heroe class="hoja" src="${s(o.id, 1)}" alt="Cinco niños sentados en el pasto, de espaldas, miran el partido" width="1200" height="800"></div>${relato(o)}<div>${filas(o, 1).replace('class="filas"', 'class="filas" style="padding-top:0"')}</div>`;

  const sistema = o => {
    const im = (p, n) => {
      const c = `${p.redonda ? 'redonda-i' : 'hoja'} ${p.cabe ? 'cabe-i' : ''}`, a = `width="${Math.round(p.w * 20)}" height="${Math.round(p.h * 20)}" ${n ? '' : 'data-heroe'}`;
      return `<div style="--r:${(p.w / p.h).toFixed(3)}"><img class="${c} ${p.noche ? 'de-dia' : ''}" src="${p.s}" alt="${esc(o.titulo)}, pieza principal" ${a}>${p.noche ? `<img class="${c} de-noche" src="${p.noche}" alt="${esc(o.titulo)}, versión nocturna" ${a}>` : ''}</div>`;
    };
    const v = o.p.length === 1 && o.p[0].h > o.p[0].w;
    return `<section class="banda sis letra-${o.letra || 'n'}${v ? ' solo-v' : ''} con-heroe">${enc(o)}<div class="piezas">${o.p.map(im).join('')}</div></section>${relato(o)}${filas(o)}`;
  };

  const tipos = { libro: [libro, vidaLibro], pila: [pila, vidaPila], pruebas: [pruebas, vidaPruebas], fierro: [fierro], letrero: [letrero], afiche: [afiche, vidaAfiche], lugar: [lugar], pantalla: [pantalla, vidaPantalla], fotos: [fotos], sistema: [sistema] };

  function vecinas(o) {
    const v = window.NOUS.obras.filter(x => x.tema === o.tema && x !== o).slice(0, 5);
    return `<nav class="vecinas" aria-label="Más trabajos parecidos"><h2>Más de ${tema(o).nombre.toLowerCase()}</h2><ul>${v.map(x => { const p = x.mini, k = Math.min(3.4, 104 / p.h, 150 / p.w); return `<li><a href="#/${x.id}"><img src="${p.s}" alt="" loading="lazy" width="${Math.round(p.w * k)}" height="${Math.round(p.h * k)}"><b>${esc(x.titulo)}</b><i>${x.que}</i></a></li>`; }).join('')}</ul><p><a class="acc" href="#/trabajos">Ver los 25 trabajos</a></p></nav>`;
  }
  return {
    monta(raiz, o) {
      const [html, vida] = tipos[o.tipo];
      raiz.className = `obra t-${o.tipo}`; raiz.innerHTML = (html(o) + cierre(o) + vecinas(o)).replace(/&(?!amp;|quot;|nbsp;|#)/g, '&amp;');
      raiz.setAttribute('aria-label', o.titulo);
      return vida ? vida(raiz, o) : null;
    }, quieto
  };
})();
