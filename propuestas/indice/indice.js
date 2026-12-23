(() => {
  const raiz = document.documentElement;
  const $ = (s, d = document) => d.querySelector(s);
  const $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const por = Object.fromEntries(TRABAJOS.map(t => [t.id, t]));
  const portada = $("#portada"), abierto = $("#abierto"), relato = $("#relato"), lomo = $("#lomo"), paso = $("#paso");
  const angosto = matchMedia("(max-width:760px)"), quieto = matchMedia("(prefers-reduced-motion:reduce)");
  history.scrollRestoration = "manual";

  /* Claro y oscuro */
  const boton = $("[data-tema-boton]");
  const rotular = () => {
    const a = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";
    boton.innerHTML = `<span class="en-ancho">Fondo ${a}</span><span class="en-fono">${a[0].toUpperCase() + a.slice(1)}</span>`;
    boton.setAttribute("aria-label", `Cambiar a fondo ${a}`);
  };
  boton.addEventListener("click", () => {
    raiz.dataset.tema = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";
    try { localStorage.setItem("nous-indice-tema", raiz.dataset.tema); } catch (e) {}
    rotular();
  });
  matchMedia("(prefers-color-scheme:dark)").addEventListener("change", e => {
    let fijo = null; try { fijo = localStorage.getItem("nous-indice-tema"); } catch (_) {}
    if (!fijo) { raiz.dataset.tema = e.matches ? "oscuro" : "claro"; rotular(); }
  });
  rotular();

  /* Columna del proyecto: los mismos trabajos, por tipo; solo el tipo actual viene abierto */
  const nombre = t => `<span class="nom ${DE_PIE(t) ? "pie" : ""}" style="${letra(t)}">${t.n}</span>`;
  lomo.innerHTML = `<a class="todos" href="#trabajos">Todos los trabajos</a>` + Object.entries(GRUPOS).map(([g, n]) =>
    `<details name="tipo" data-g="${g}"><summary>${n}</summary><ul>${DEL(g).map(t => `<li><a data-id="${t.id}" href="#/${t.id}">${nombre(t)}</a></li>`).join("")}</ul></details>`).join("");
  const enPortada = {}, enLomo = {};
  TRABAJOS.forEach(t => { enPortada[t.id] = $(`#i-${t.id} .nom`); enLomo[t.id] = $(`[data-id="${t.id}"] .nom`, lomo); });

  /* Cada nombre viaja desde la portada hasta su lugar en la columna */
  function animar(cambio, desde, hasta) {
    if (!document.startViewTransition || quieto.matches || document.hidden) { cambio(); return; }
    const poner = (g, v) => Object.entries(g).forEach(([id, a]) => { if (a) a.style.viewTransitionName = v ? "n-" + id : ""; });
    poner(desde, 1);
    const vt = document.startViewTransition(() => { poner(desde, 0); cambio(); poner(hasta(), 1); });
    vt.ready.catch(() => {});
    vt.finished.finally(() => { poner(desde, 0); poner(enPortada, 0); poner(enLomo, 0); });
  }

  /* Menú: marca dónde estás */
  function marcar() {
    let k = "";
    if (puesto) k = "trabajos";
    else for (const id of ["trabajos", "nosotros", "contacto"]) if ($("#" + id).getBoundingClientRect().top < innerHeight * .45) k = id;
    if (!puesto && k && scrollY + innerHeight >= raiz.scrollHeight - 4) k = "contacto";
    $$("[data-menu]").forEach(a => a.dataset.menu === k ? a.setAttribute("aria-current", puesto ? "true" : "location") : a.removeAttribute("aria-current"));
  }

  /* Direcciones */
  let puesto = null, limpiar = null;
  const clave = () => decodeURIComponent(location.hash.slice(1));
  function pintar(t) {
    raiz.style.cssText = "";
    /* el logo va en negro o en blanco según el fondo de la obra */
    raiz.classList.toggle("tinta-clara", !!t && parseInt(t.claro[1].slice(1, 3), 16) > 128);
    if (t) ["fondo", "tinta", "acento"].forEach((k, i) => {
      raiz.style.setProperty(`--${k}-c`, t.claro[i]); raiz.style.setProperty(`--${k}-o`, t.oscuro[i]);
    });
  }
  function abrir(t) {
    limpiar?.();
    portada.hidden = true; abierto.hidden = false;
    raiz.classList.add("con-relato"); pintar(t);
    const i = EN_ORDEN.indexOf(t), n = EN_ORDEN.length, a = EN_ORDEN[(i + n - 1) % n], s = EN_ORDEN[(i + 1) % n];
    relato.innerHTML = RELATOS.componer(t, [a, s]);
    limpiar = RELATOS.activar(t, relato) || null;
    paso.innerHTML = `<a href="#/${a.id}" aria-label="Proyecto anterior: ${a.n}"><small>Anterior</small>${a.breve || a.n}</a><a href="#trabajos">Ver todos</a><a href="#/${s.id}" aria-label="Proyecto siguiente: ${s.n}"><small>Siguiente</small>${s.breve || s.n}</a>`;
    $$("details", lomo).forEach(d => { d.open = d.dataset.g === t.grupo; });
    $$("[data-id]", lomo).forEach(x => x.dataset.id === t.id ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current"));
    document.title = `${t.n}: ${t.corto.toLowerCase()}. Nous Diseño`;
    scrollTo(0, 0);
  }
  function cerrar() {
    limpiar?.(); limpiar = null;
    abierto.hidden = true; portada.hidden = false; relato.replaceChildren();
    raiz.classList.remove("con-relato"); pintar(null);
    document.title = "Nous Diseño: libros, logos, letreros y sitios web";
  }
  const foco = e => e?.focus({ preventScroll: true });
  function ir() {
    const k = clave(), t = k[0] === "/" ? por[k.slice(1)] : null, venia = puesto;
    if (t) {
      if (t === puesto) return;
      puesto = t;
      const h = () => $("h1", relato);
      if (venia) { abrir(t); foco(h()); }
      else animar(() => { abrir(t); foco(h()); }, enPortada, () => angosto.matches ? { [t.id]: h() } : { ...enLomo, [t.id]: h() });
      marcar(); return;
    }
    puesto = null;
    const llegar = () => {
      if (venia) cerrar();
      /* al volver de un proyecto, la lista queda en ese proyecto */
      if (venia && (!k || k === "trabajos")) { const a = $("#i-" + venia.id); a.scrollIntoView({ block: "center" }); foco(a); }
      else if (k && document.getElementById(k)) { const d = document.getElementById(k); d.scrollIntoView(); foco($("h2", d) && k !== "trabajos" ? $("h2", d) : d); }
      else scrollTo(0, 0);
      window.RESPIRA?.();
      marcar();
    };
    if (venia) animar(llegar, angosto.matches ? { [venia.id]: $("h1", relato) } : { ...enLomo, [venia.id]: $("h1", relato) }, () => enPortada);
    else llegar();
  }
  addEventListener("hashchange", ir);
  addEventListener("keydown", e => { if (e.key === "Escape" && puesto) location.hash = "trabajos"; });
  /* tocar un enlace a la sección donde ya se está también lleva a ella */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute("href");
    if (h === "#") { e.preventDefault(); const p = puesto; puesto = null; if (p) cerrar(); history.pushState(null, "", location.pathname); scrollTo(0, 0); marcar(); }
    else if (h === location.hash) { e.preventDefault(); ir(); }
  });
  let espera = 0;
  addEventListener("scroll", () => { espera ||= requestAnimationFrame(() => { espera = 0; marcar(); }); }, { passive: true });
  addEventListener("popstate", () => { if (!location.hash) ir(); });
  if (clave()) ir(); else marcar();
  document.fonts.ready.then(() => { if (!puesto && clave() && scrollY) ir(); });
})();
