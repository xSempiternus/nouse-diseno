/* La letra respira: lejos, cada nombre va angosto y fino; al frente toma el ancho y el grosor de su obra.
   Las letras altas (Murmure) no se ensanchan: suben desde el renglón. Con movimiento reducido no hace nada. */
(() => {
  const quieto = matchMedia("(prefers-reduced-motion:reduce)"), portada = document.getElementById("portada");
  const lim = v => v < 0 ? 0 : v > 1 ? 1 : v, suave = v => v * v * (3 - 2 * v);
  const obras = [...portada.querySelectorAll(".fila a")].map(a => {
    const e = getComputedStyle(a), nom = a.querySelector(".nom");
    return { a, nom, tira: a.querySelector(".tira"), pie: nom.classList.contains("pie"),
      w: +e.getPropertyValue("--w") || 100, g: +e.getPropertyValue("--g") || 60,
      col: [...a.closest(".fila").children].indexOf(a.closest("li")), n: 0, f: 0, r: .6 };
  });
  const PASOS = 9;
  let H = innerHeight, cab = 56, vivo = false, alto = 0, id = 0, antes = 0, yAntes = scrollY;

  const letra = (o, k) => {
    if (o.pie) return;
    const g0 = o.w < 110 && o.g < 110 ? o.g : Math.min(o.g, 25); /* casi sin ancho que ganar: adelgazarla la haría salirse */
    if (o.nivel === k) return;
    o.nivel = k;
    o.nom.style.fontVariationSettings = k === 1 ? "" : `"wdth" ${(100 + (o.w - 100) * k).toFixed(1)},"wght" calc(${(g0 + (o.g - g0) * k).toFixed(1)}*var(--aire))`;
  };
  function poner(o) {
    const n = Math.round(o.n * 400) / 400, f = Math.round(o.f * 400) / 400;
    if (n !== o.pn) {
      o.pn = n;
      if (o.pie) o.nom.querySelectorAll(".l").forEach(l => { l.style.transform = n < 1 ? `translateY(${((1 - n) * 62).toFixed(1)}%)` : ""; });
      else {
        /* pocas formas reales de letra (dibujar una nueva cuesta) y un estirado mínimo entre una y otra */
        const v = Math.round(n * PASOS) / PASOS, x = (o.a0 + (o.a1 - o.a0) * n) / o.anchos[Math.round(n * PASOS)];
        letra(o, v);
        o.nom.style.willChange = n < 1 && n > 0 ? "transform" : "";
        o.nom.style.transform = n < 1 && n > 0 ? `scaleX(${x.toFixed(4)})` : "";
      }
    }
    if (f !== o.pf) {
      o.pf = f;
      /* una tapa del color del papel que se corre: más liviano que recortar la foto */
      const c = ((1 - f) * (1 - o.r)).toFixed(4);
      o.tapa.style.transform = o.pie ? `scaleY(${c})` : `scaleX(${c})`;
    }
  }
  /* cuánto ocupa cada nombre en su forma angosta: la foto parte de ese mismo ancho */
  function medir() {
    if (portada.hidden) return;
    H = innerHeight; cab = document.querySelector(".cabeza").offsetHeight;
    const ancho = o => { const r = document.createRange(); let m = 0; o.nom.querySelectorAll(".l").forEach(l => { r.selectNodeContents(l); for (const q of r.getClientRects()) m = Math.max(m, q.width); }); return m; };
    const van = obras.filter(o => !o.pie);
    van.forEach(o => { o.nom.style.transform = ""; o.anchos = []; });
    for (let i = 0; i <= PASOS; i++) { van.forEach(o => letra(o, i / PASOS)); van.forEach(o => o.anchos.push(ancho(o) || 1)); }
    van.forEach(o => { o.a0 = o.anchos[0]; o.a1 = o.anchos[PASOS]; o.r = Math.min(.7, o.a0 / o.a1); });
    /* las alturas no cambian con la animación: se miden una sola vez */
    obras.forEach(o => { const r = o.nom.getBoundingClientRect(), t = o.tira.getBoundingClientRect(); o.y0 = r.top + scrollY; o.yb = r.bottom + scrollY; o.t0 = t.top + scrollY; o.tb = t.bottom + scrollY; });
    obras.forEach(o => { o.pn = o.pf = null; poner(o); });
    alto = portada.offsetHeight;
  }
  function meta(o) {
    const y = scrollY, r = { top: o.y0 - y, bottom: o.yb - y }, t = { top: o.t0 - y, bottom: o.tb - y };
    o.lejos = t.bottom < -H * .3 || r.top > H * 1.3;
    const atraso = o.col * .05, entra = (y, d) => suave(lim((H * (1 - atraso) - y) / (H * d)));
    const deInicio = o.y0 < H, foco = o.a.matches(":focus-visible");
    const sale = o.pie ? 1 : suave(lim((r.bottom - cab) / (H * .2)));
    o.mn = foco ? 1 : Math.min(deInicio ? 1 : entra(r.top, .34), sale);
    o.mf = foco || deInicio ? 1 : entra(t.top, .3);
  }
  function cuadro(t) {
    id = 0;
    if (!vivo || portada.hidden) return;
    const dt = Math.min(50, t - antes || 16); antes = t;
    const salto = Math.abs(scrollY - yAntes) > H * 1.2; yAntes = scrollY;
    const p = 1 - Math.exp(-dt / 85); let sigue = false;
    obras.forEach(meta);
    obras.forEach(o => {
      const q = salto || o.lejos ? 1 : p;
      o.n += (o.mn - o.n) * q; o.f += (o.mf - o.f) * q;
      if (Math.abs(o.mn - o.n) < .003) o.n = o.mn; else sigue = true;
      if (Math.abs(o.mf - o.f) < .003) o.f = o.mf; else sigue = true;
      poner(o);
    });
    if (sigue) pedir();
  }
  const pedir = () => { if (!id) { if (!antes || performance.now() - antes > 60) antes = performance.now() - 16; id = requestAnimationFrame(cuadro); } };
  /* al volver de un trabajo: todo en su lugar de inmediato */
  function ya() {
    if (!vivo || portada.hidden) return;
    if (!obras[0].y0 || Math.abs(portada.offsetHeight - alto) > 2) medir();
    yAntes = scrollY; obras.forEach(meta); obras.forEach(o => { o.n = o.mn; o.f = o.mf; poner(o); });
  }
  function partir() {
    vivo = !quieto.matches;
    document.documentElement.classList.toggle("resp", vivo);
    if (vivo) obras.forEach(o => { if (!o.tapa) { o.tapa = document.createElement("i"); o.tapa.className = "tapa" + (o.pie ? " alta" : ""); o.tira.append(o.tapa); } });
    if (vivo) { medir(); pedir(); }
    else obras.forEach(o => { if (!o.tapa) return; o.n = o.f = 1; o.pn = o.pf = null; poner(o); });
  }
  window.RESPIRA = ya;
  let anchoAntes = innerWidth;
  addEventListener("scroll", () => { if (vivo) pedir(); }, { passive: true });
  /* en teléfono la barra del navegador cambia el alto a cada rato: solo se mide de nuevo si cambia el ancho */
  addEventListener("resize", () => { if (!vivo) return; if (innerWidth !== anchoAntes) { anchoAntes = innerWidth; medir(); } pedir(); });
  portada.addEventListener("focusin", () => { if (vivo) pedir(); });
  new ResizeObserver(() => { if (vivo && !portada.hidden && alto && Math.abs(portada.offsetHeight - alto) > 2) { medir(); pedir(); } }).observe(portada);
  quieto.addEventListener("change", partir);
  document.fonts.ready.then(partir);
})();
