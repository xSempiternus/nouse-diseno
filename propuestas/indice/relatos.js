/* Cada trabajo compone su página. Nada de lo escrito aquí sale de otra parte que las imágenes o los datos del archivo;
   lo que falta queda entre corchetes. */
const RELATOS = (() => {
  const RUTA = "../../assets/";
  const src = (t, i, a = 1200) => `${RUTA}${t.id}/${t.img[i - 1][0]}-${a}.webp`;
  const pct = n => (n * 100).toFixed(3) + "%";

  /* figura: i imagen, c columnas de 12, m columnas en teléfono, pie, r recorte [x,y,ancho,alto] en px de la imagen */
  function f(t, i, c, o = {}) {
    const [, w, h, alt] = t.img[i - 1], r = o.r, [a, z] = c.split("/").map(Number);
    const vw = Math.round((z - a) / 12 * 86);
    const im = r
      ? `<div class="rec" style="aspect-ratio:${r[2]}/${r[3]}"><img src="${src(t, i)}" alt="${o.alt ?? alt}" width="${w}" height="${h}" loading="${o.ya ? "eager" : "lazy"}" style="width:${pct(w / r[2])};left:${pct(-r[0] / r[2])};top:${pct(-r[1] / r[3])}"></div>`
      : `<img src="${src(t, i)}" srcset="${src(t, i, 400)} 400w, ${src(t, i)} ${w}w" sizes="(max-width:760px) ${o.m ? 60 : 100}vw, ${vw}vw" alt="${o.alt ?? alt}" width="${w}" height="${h}" loading="${o.ya ? "eager" : "lazy"}">`;
    return `<figure class="${o.k || ""}" style="--col:${c};--mov:${o.m || "1/-1"};${o.s || ""}">${im}${o.pie ? `<figcaption>${o.pie}</figcaption>` : ""}</figure>`;
  }
  /* el nombre va en la entrada común; aquí ya no se repite */
  const h1 = () => "";
  const x = (c, html, k = "", m = "1/-1", s = "") => html.trim() ? `<div class="txt ${k}" style="--col:${c};--mov:${m};${s}">${html}</div>` : "";
  const ficha = () => "";
  /* lo que falta se junta y se muestra al final del proyecto */
  let pendientes = [];
  const falta = s => { pendientes.push(s); return ""; };
  const g = (...h) => `<div class="g">${h.join("")}</div>`;

  const P = {};

  /* 1. Un libro se hojea. Los pares de páginas del archivo son anverso y reverso de una misma hoja,
        así que al dar vuelta la hoja aparece la página que de verdad le corresponde. */
  P["libro-accion-cerezo"] = t => {
    const cara = (i, lado, n) => `<div class="cara ${lado} ${i === 2 ? "tapa" : ""}" ${n ? `data-n="${n}"` : ""}><div class="pliego" style="background-image:url(${src(t, i)})"></div></div>`;
    const lisa = l => `<div class="cara lisa ${l}"></div>`;
    const hoja = (a, b) => `<div class="hoja">${a}${b}</div>`;
    const tira = [[2, "der", "Tapa"], [3, "izq", "1"], [3, "der", "2"], [4, "izq", "3"], [4, "der", "4"], [5, "izq", "11"], [5, "der", "12"], [6, "izq", "15"], [6, "der", "16"], [2, "izq", "Contratapa"]];
    return `<section class="libro" aria-label="El libro, para pasar las páginas" tabindex="0">
        <div class="mesa"><div class="tomo">
          ${hoja(cara(2, "der"), lisa("rev"))}
          ${hoja(cara(3, "izq"), cara(3, "der rev"))}
          ${hoja(cara(4, "izq"), cara(4, "der rev"))}
          ${hoja(cara(5, "izq"), cara(5, "der rev"))}
          ${hoja(cara(6, "izq"), cara(6, "der rev"))}
          ${hoja(lisa(""), cara(2, "izq rev"))}
        </div></div>
        <div class="cz-tira">${tira.map(([i, l, n]) => `<figure>${cara(i, l)}<figcaption>${isNaN(n) ? n : "Página " + n}</figcaption></figure>`).join("")}</div>
        <div class="cz-mando"><button type="button" data-ir="-1">Página anterior</button><button type="button" data-ir="1">Pasar la página</button>
          <p class="cz-pie" role="status"></p><button type="button" class="cz-corte" aria-pressed="false">Ver el libro ya cortado</button></div>
      </section>
      ${g(x("1/6", `<p>Las páginas están tal como se mandaron a la imprenta. Las marcas de las esquinas indican dónde cortar el papel y las barras de colores sirven para revisar la tinta.</p><p>En la página 2 dice quiénes lo hicieron. Diseño: Cristián Richardson H. Letra: Australis, de Francisco Gálvez P. Impresión: Editorial Valente. Santiago de Chile, diciembre de 2011. 500 ejemplares.</p>${falta("páginas que faltan y qué pidió la galería")}`),
        f(t, 1, "7/13", { pie: "El libro terminado, de pie." }))}`;
  };

  /* 2. Un logo muestra sus descartes. */
  const SIGNOS = [[51,32,97,103],[205,33,87,103],[344,44,109,81],[519,45,56,79],[649,35,96,99],[52,157,89,78],[198,155,97,82],[350,146,93,100],[505,131,84,131],[650,153,95,85],[53,283,89,83],[194,292,109,66],[356,280,89,89],[513,280,77,89],[660,296,86,58],[49,386,168,128],[313,391,166,120],[573,399,171,104],[49,550,135,77],[221,554,157,70],[397,538,171,102],[586,528,158,120],[48,684,229,63],[314,663,171,104],[528,681,216,68],[790,34,66,67],[786,133,73,60],[791,225,63,66],[786,319,72,70],[790,416,66,67],[800,508,44,74],[794,607,57,66],[794,703,57,64],[916,33,96,55],[932,170,64,54],[912,307,105,51],[933,430,61,77],[935,574,59,60],[913,713,102,55],[1057,32,95,88],[1073,180,63,55],[1067,306,77,65],[1058,441,94,57],[1059,573,93,55],[1062,695,87,73]];
  const FAM = "b vvvv vvvvv vvvvv bbc bbcb bco mcccbocb mccbbc obbcom".replace(/ /g, "");
  P["valdes-y-jerez"] = t => {
    const cu = k => [...FAM].filter(c => c === k).length;
    const bot = (k, s) => `<button type="button" data-fam="${k}" aria-pressed="false">${cu(k)} ${s}</button>`;
    return `${g(h1(t, "Valdés y Jerez", "", "grid-column:1/-1"),
      x("1/8", `<p class="vj-frase">Antes de elegir se hicieron ${SIGNOS.length} pruebas. Toca un grupo para verlo: ${bot("v", "con las iniciales")}, ${bot("b", "con balanza")}, ${bot("c", "con columnas o templo")}, ${bot("m", "con mazo")} y ${bot("o", "con otra cosa")}.</p>`), x("9/13", ficha(t) + falta("por qué quedó la balanza")))}
      <div class="vj-hoja" role="img" aria-label="Las ${SIGNOS.length} pruebas del logo">${SIGNOS.map(([X, Y, W, H], i) => `<span class="signo${i === 0 ? " quedo" : ""}" data-fam="${FAM[i]}" style="--sw:${W};--sh:${H};background-position:calc(${-X}px*var(--e)) calc(${-Y}px*var(--e))"></span>`).join("")}</div>
      <div class="vj-elegido">${f(t, 2, "1/13", { r: [70, 45, 460, 320], alt: "Logotipo elegido: balanza cuyo eje es una espada, sobre el nombre Valdés & Jerez, Estudio jurídico" })}
        <div><p>El dibujo que quedó es el primero de las pruebas, arriba a la izquierda: una balanza cuyo eje es una espada. En la prueba no lleva nombre; más abajo aparece en dorado, con otra letra.</p></div></div>
      ${g(f(t, 2, "1/7", { pie: "El logo en vertical, en horizontal, en blanco y en dorado." }), f(t, 3, "7/13", { pie: "Tarjetas en azul noche y crema.", s: "margin-top:7vw" }), f(t, 4, "3/11", { pie: "La hoja de áreas: civil, familia, laboral, penal, comercial y policía local." }))}`;
  };

  /* 3. Un letrero se ve en la calle: el nombre es el frontis y cambia con la obra. */
  P["giganton"] = t => {
    const paso = (e, i, txt, r) => `<div class="gi-paso" data-e="${e}">${f(t, i, "1/13", { r, ya: e === 0 })}<p>${txt}</p></div>`;
    return `<div class="gi-banda" data-e="0"><p class="nom tit" aria-hidden="true" style="${letra(t)}">${[..."GIGANTON"].map(l => `<i>${l}</i>`).join("")}</p></div>
      ${paso(0, 3, "Primero, una imagen de prueba: el letrero puesto sobre una foto del local.", [0, 60, 1200, 780])}
      ${paso(1, 4, "La G en el taller, boca abajo. Le están pegando los bordes.", [0, 40, 598, 760])}
      ${paso(2, 4, "Las letras blancas ya están sobre la entrada; las tres primeras siguen con el papel que marca su lugar.", [602, 30, 598, 760])}
      ${paso(3, 5, "Se encienden las primeras luces, todavía sin tapa de color.", [0, 60, 1200, 760])}
      ${paso(4, 6, "El acrílico magenta entra letra por letra. En la foto van tres puestas y una detrás de quien instala.", [0, 60, 1200, 760])}
      ${g(x("1/5", `<p>El mismo nombre acompaña a una mascota con gorro de cocinera, a la marca China y a un vale de $5.000 con las sucursales de Iquique.</p>${ficha(t)}${falta("fecha de instalación y quién fabricó el letrero")}`), f(t, 1, "5/13"), f(t, 2, "3/11"))}`;
  };

  /* 4. Un afiche: la sesión, el encuadre, la letra. */
  P["galmet-exposiciones"] = t => `
    <section class="qu-escena" aria-label="De la sesión al afiche"><div class="qu-fijo">
      <div class="qu-marco" data-e="0">
        <img class="q0" src="${src(t, 2)}" alt="${t.img[1][3]}" width="1000" height="773">
        <img class="q1" src="${src(t, 3)}" alt="${t.img[2][3]}" width="1000" height="773">
        <img class="q2" src="${src(t, 1)}" alt="${t.img[0][3]}" width="1000" height="773">
      </div>
      <div class="qu-lado">${h1(t, "Quiltro")}
        <ol><li>El perro duerme sobre el papel.</li><li>Levanta la cabeza. Esta es la foto elegida.</li><li>La foto se recorta: quedan fuera el techo y parte del pasto.</li><li>Se agrega el texto, en blanco sobre negro. Exposición de Herbert Mulanovich, texto de Rodrigo Quijano. Galería Metropolitana, sábado 2 de octubre de 2021, 19:00.</li></ol></div>
    </div></section>
    ${g(f(t, 4, "1/8", { pie: "Otras dos fotografías de perros, junto a un muro." }), f(t, 5, "8/13", { s: "align-self:end" }), x("8/13", falta("quién hizo las fotografías y cuántos afiches se imprimieron")))}
    <section class="qu-otro"><h2>Arte Memoria Identidad</h2>${f(t, 7, "1/13", { r: [240, 0, 520, 773] })}<div><p>El segundo afiche es vertical y no lleva fotografía. Anuncia el 4.º Concurso de Arte Contemporáneo en la comuna de Pedro Aguirre Cerda, 2021, sobre un plano dibujado con árboles vistos desde arriba.</p>${ficha(t)}${f(t, 6, "1/13")}</div></section>`;

  /* 5. Una revista se apila por números. */
  P["revista-sml"] = t => {
    const T = [[16, 1], [17, 5, [600, 0, 600, 766]], [18, 2], [19, 7, [620, 19, 561, 727]], [20, 3], [21, 0, "img/sml-21.webp", 1297], [22, 0, "img/sml-22.webp", 1276], [23, 4], [24, 0, "img/sml-24.webp", 1286]];
    const tomo = ([n, i, r, alto]) => {
      const [, w, h] = i ? t.img[i - 1] : [r, 1000, alto], c = i && r || [0, 0, w, h];
      return `<li><button type="button" aria-expanded="${n === 18}" aria-label="Portada del número ${n}"><span class="sm-tapa"><span class="rec" style="aspect-ratio:${c[2]}/${c[3]}"><img src="${i ? src(t, i) : r}" alt="" width="${w}" height="${h}" style="width:${pct(w / c[2])};left:${pct(-c[0] / c[2])};top:${pct(-c[1] / c[3])}"></span></span><span class="sm-n">${n}</span></button></li>`;
    };
    return `${g(h1(t, "Revista SML", "", "grid-column:1/8"), x("8/13", `<p>El nombre va siempre arriba; cambian el retrato y el color de la letra. Toca una portada para verla entera.</p>${ficha(t)}`))}
      <ol class="sm-pila">${T.map(tomo).join("")}</ol>
      ${g(x("1/4", `<p>La portada 22 también está en <a href="#/espacio-del-hombre">Espacio del Hombre</a>, impresa en hojas grandes.</p>`), f(t, 6, "4/13", { pie: "Comienzo de una entrevista: título a un lado y retrato a página completa." }),
        f(t, 8, "1/8"), f(t, 10, "8/13", { s: "align-self:end" }), f(t, 5, "1/5"), f(t, 7, "5/9", { m: "1/7" }), f(t, 9, "9/13", { m: "7/13" }))}`;
  };

  /* 6. Una marca que ya estaba en el edificio. */
  P["yungay-historico"] = t => `
    <div class="yu-eje">${h1(t, "Yungay Histórico")}
      <p>El ornamento está en lo alto de la fachada. La marca toma ese óvalo, le deja las hojas y le pone las iniciales adentro.</p>
      <div class="yu-cala" style="--v:50%"><div class="rec" style="aspect-ratio:600/400"><img src="${src(t, 2)}" alt="Ornamento de yeso en el frontón de la casona" width="1200" height="800" style="width:200%;left:0;top:0"></div>
        <div class="yu-marca"><div class="rec" style="aspect-ratio:208/210"><img src="${src(t, 1)}" alt="La marca: el mismo óvalo con las letras YH" width="1200" height="800" style="width:${pct(1200 / 208)};left:${pct(-60 / 208)};top:${pct(-28 / 210)}"></div></div>
        <input type="range" min="0" max="100" value="50" aria-label="De la fachada a la marca"></div>
      <p class="yu-pie"><span>La marca</span><span>La fachada</span></p>
    </div>
    <div class="yu-par">${f(t, 2, "1/7", { r: [600, 402, 600, 398], alt: "Fierros del balcón, con dos espirales" })}${f(t, 2, "7/13", { r: [60, 450, 480, 300], alt: "Dibujo en negro de los fierros" })}
      <p>Los fierros del balcón pasaron por el mismo camino: fotografía a un lado, dibujo en negro al otro.</p></div>
    ${g(f(t, 1, "1/8", { r: [0, 401, 653, 399], alt: "La casona de la esquina, edificio de 1924", pie: "Casona Cruz Montt, edificio de 1924, calle Huérfanos." }), f(t, 1, "8/13", { r: [655, 0, 545, 400], alt: "Letrero redondo con la marca, en la fachada", s: "align-self:end" }),
      f(t, 2, "1/6", { r: [610, 50, 580, 320], alt: "Letras Copperplate y Pluto junto al dibujo de una ventana", pie: "Las letras elegidas, Copperplate y Pluto, junto al dibujo de una ventana." }), x("7/13", `${ficha(t)}${falta("cómo llegó el encargo y qué partes del edificio se revisaron")}`),
      f(t, 5, "1/9"), f(t, 4, "9/13", { s: "align-self:end" }), f(t, 3, "3/11"),
      f(t, 7, "1/7"), f(t, 8, "7/13"), f(t, 11, "1/5", { m: "1/7" }), f(t, 10, "5/9", { m: "7/13" }), f(t, 13, "9/13"), f(t, 6, "1/5"), f(t, 9, "5/9", { m: "1/7" }), f(t, 12, "9/13", { m: "7/13" }))}`;

  /* Los demás: cada uno con su propia página, más breve */
  P["anuarios-imlp"] = t => {
    const a = (n, i, int, tx) => `<section class="an-ano"><h2>${n}</h2>${f(t, i, "1/13", { k: "an-tapa" })}<div class="an-int">${int.map(k => f(t, k, "1/13")).join("")}<p>${tx}</p></div></section>`;
    return `${g(h1(t, "Anuarios IMLP", "", "grid-column:1/-1"), x("1/6", "<p>Instituto Miguel León Prado. Cinco tapas en ocho años: el encargo se repite y la tapa se dibuja de nuevo cada vez.</p>" + ficha(t)), x("7/12", falta("quién ilustró cada tapa")))}
      ${a(2014, 10, [], "La única tapa con fotografía: la entrada, la palmera, la bandera.")}
      ${a(2015, 1, [2, 3], "Un león a línea ocupa tapa y contratapa. Adentro, triángulos de colores en los bordes.")}
      ${a(2017, 11, [], "Tres árboles, de menor a mayor, negros sobre verde.")}
      ${a(2020, 4, [5, 6], "Oso y león en llamas sobre negro. Lleva impreso «Generación 2020».")}
      ${a(2022, 7, [8, 9], "El león se arma con hojas y letras sueltas. Los retratos llenan las letras de cada curso.")}`;
  };
  P["be-good"] = t => `${f(t, 1, "1/13", { ya: 1, k: "sangre" })}${g(h1(t, "Be Good", "", "grid-column:1/-1"), x("1/6", `<p>La segunda o lleva una sonrisa debajo. Esa misma letra se vuelve ventana: dentro caben un parque, el mar o una hoja.</p>${ficha(t)}`), x("8/13", falta("qué vende Be Good y qué pidió")),
    f(t, 2, "1/8"), f(t, 3, "6/13", { s: "margin-top:-9vw;position:relative" }), x("1/13", "<p>Una página, tres textos: «¿Qué hacemos?» cambia de palabra y mueve el recuadro verde.</p>"), f(t, 4, "1/5"), f(t, 5, "5/9", { m: "1/7" }), f(t, 6, "9/13", { m: "7/13" }))}`;
  P["libro-eclipse"] = t => `<div class="ec-banda">${f(t, 2, "1/13", { ya: 1 })}</div>${g(h1(t, "Eclipse Solar 2019", "", "grid-column:1/-1"), x("1/5", `<p>Un libro alargado: abierto mide casi dos veces y media más de ancho que de alto. La foto de la tapa sigue por la contratapa, con el sol en la mitad derecha.</p>${ficha(t)}`), x("8/13", "<p>Vicuña, IV Región. En la tapa firman Luis Barriga y César Cortés.</p>" + falta("tiraje y papel")))}
    <div class="ec-banda">${f(t, 3, "1/13")}${f(t, 4, "1/13")}${f(t, 5, "1/13")}${f(t, 6, "1/13")}</div>${g(f(t, 1, "4/10"))}`;
  P["el-cucurucho"] = t => `<div class="cu-neon">${f(t, 5, "1/13", { ya: 1, r: [180, 20, 840, 730] })}</div>${g(h1(t, "El Cucurucho", "", "grid-column:1/-1"), x("1/6", `<p>Un gramófono dibujado con línea de un solo grueso, como un tubo de neón. El letrero terminó encendido sobre el muro de ladrillo del escenario.</p>${ficha(t)}`), f(t, 9, "6/13", { pie: "El letrero, puesto." }),
    f(t, 1, "1/7", { pie: "La letra a pulso, de más fina a más gruesa." }), f(t, 3, "7/13", { s: "margin-top:6vw" }), f(t, 2, "1/5"), f(t, 4, "5/13", { pie: "Dos letreros probados sobre el mismo portón." }), f(t, 10, "1/8"), x("8/13", falta("quién fabricó el neón"), "", "1/-1", "align-self:end"), f(t, 6, "1/5"), f(t, 7, "5/9", { m: "1/7" }), f(t, 8, "9/13", { m: "7/13" }))}`;
  P["espacio-del-hombre"] = t => `${f(t, 6, "1/13", { ya: 1, k: "sangre", r: [0, 120, 1000, 410] })}${g(h1(t, "Espacio del Hombre", "", "grid-column:1/-1"), f(t, 1, "4/10", { pie: "Adentro, la revista cubre muros y piso." }), x("10/13", `<p>La revista SML hecha recinto: portadas y páginas ampliadas forman la fachada de una carpa en el Parque Bicentenario, del 16 al 19 de agosto de 2018.</p>${ficha(t)}`, "", "1/-1", "align-self:end"), x("1/4", falta("metros de gráfica impresa y quién montó"), "", "1/-1", "grid-row:2"),
    f(t, 4, "1/8", { pie: "Lo mismo en pequeño: la portada 22 lleva el sello del evento." }), f(t, 3, "8/13", { s: "align-self:end" }), f(t, 2, "1/7"), f(t, 5, "7/13"))}`;
  P["facup-chile-2023"] = t => `${g(h1(t, "FA Cup Chile 2023", "", "grid-column:1/-1"))}<div class="fa-cancha">${f(t, 1, "1/9", { ya: 1 })}${f(t, 2, "9/13", { s: "align-self:end" })}${f(t, 3, "1/6")}${x("6/9", `<p>Fotografías de un campeonato infantil. Las tres primeras llevan la gráfica puesta: una franja verde con «FA Cup Chile Stgo» abajo a la izquierda.</p>${ficha(t)}${falta("quién fotografió")}`)}${f(t, 6, "9/13")}${f(t, 5, "3/13")}${f(t, 8, "1/7")}${f(t, 7, "7/13")}${f(t, 4, "1/11")}</div>`;
  P["libro-galmet"] = t => `${g(h1(t, "Libro Galmet 2018", "", "grid-column:1/-1"), f(t, 2, "1/13", { ya: 1 }))}<div class="ga-dos"><p>El libro corre en dos idiomas y los separa con color: el español en negro, el inglés en naranja, siempre en la columna de al lado.</p><p>${t.cliente}. La tapa dice «2011 - 2017…», con Ana María Saavedra y Luis Alarcón como editores.</p>${falta("tiraje e imprenta")}</div>
    ${g(f(t, 5, "1/7"), f(t, 6, "7/13"), f(t, 7, "4/13", { pie: "Mapas y esquemas entran en la columna de texto." }), f(t, 8, "1/9"), f(t, 3, "9/13", { s: "align-self:end" }), f(t, 4, "1/6"), f(t, 1, "6/13"))}`;
  P["web-imprenta-los-heroes"] = t => `<div class="he-cab">${h1(t, "Imprenta Los Héroes")}${f(t, 1, "1/13", { ya: 1 })}<div><p>Una imprenta que vende por catálogo: el sitio muestra sus productos con precio y el rojo de la marca hace de fondo.</p>${ficha(t)}${falta("año de publicación y si sigue en línea")}</div></div>${g(f(t, 3, "1/8"), f(t, 2, "8/13", { s: "margin-top:12vw" }), f(t, 5, "2/9"), f(t, 4, "9/13", { m: "1/7", s: "align-self:end" }), f(t, 6, "6/13", { m: "7/13" }))}`;
  P["web-ewox"] = t => `${g(h1(t, "Ewox", "", "grid-column:1/8"), x("9/13", `<p>Seis páginas con una misma cabecera azul: portada, empresa, servicios, productos, proyectos y noticias.</p>${ficha(t)}${falta("año y alcance del encargo")}`), f(t, 1, "1/13", { ya: 1 }))}<div class="ew-esc">${[2, 3, 4, 5, 6].map(i => f(t, i, "1/13", { pie: ["Empresa", "Servicios", "Productos", "Proyectos", "Noticias"][i - 2] })).join("")}</div>`;
  P["web-termoservicios"] = t => `<div class="te-tira" tabindex="0" role="region" aria-label="Páginas del sitio">${[1, 2, 3, 4, 5].map(i => f(t, i, "1/13", { ya: i < 3 })).join("")}</div>${g(h1(t, "Termoservicios", "", "grid-column:1/-1"), x("1/5", `<p>Cada sección abre con una fotografía de lado a lado y su nombre en una franja celeste. La ficha de producto se queda con el blanco.</p>${ficha(t)}${falta("año de publicación")}`), f(t, 6, "5/13"))}`;
  P["la-foca"] = t => {
    const s = [["#c2161c", [0, 0, 598, 386]], ["#f8e711", [602, 0, 598, 386]], ["#4a2a1c", [0, 391, 598, 386]], ["#9cc435", [602, 391, 598, 386]]];
    return `<div class="fo-sabores">${s.map(([c, r], i) => f(t, 2, "1/13", { r, ya: 1, s: `background:${c}`, alt: ["Afrutíllate: helado y frutilla", "Elimónate: helado y limón", "Achocolátonate: helado y chocolate", "Naturalmenta: helado y menta"][i] })).join("")}</div>
      ${g(h1(t, "La Foca", "", "grid-column:1/9"), x("9/13", `<p>El encargo, según la primera lámina: rediseño de logotipo, identidad corporativa y comunicación en los locales. El sello redondo se queda igual y alrededor cambia todo: sabores que son verbos, vasos, cartas, pendones.</p>${ficha(t)}`), f(t, 4, "1/8"), f(t, 3, "8/13", { s: "align-self:end" }),
      f(t, 14, "1/13", { pie: "El sello encendido sobre el local." }), f(t, 9, "1/5"), f(t, 10, "5/9", { m: "1/7" }), f(t, 11, "9/13", { m: "7/13" }), f(t, 7, "1/7"), f(t, 8, "7/13"), x("1/4", falta("qué versión de la gráfica usa hoy cada local")), f(t, 6, "4/13"), f(t, 5, "1/8"), f(t, 15, "8/13", { s: "align-self:end" }), f(t, 12, "1/9"), f(t, 13, "9/13", { r: [370, 60, 460, 680] }), f(t, 1, "4/10"))}`;
  };
  P["manual-de-estilo"] = t => `<div class="de-pie">${h1(t, "Manual de Estilo")}<div>${f(t, 1, "1/13", { ya: 1 })}${g(x("1/8", `<p>Cuatro portadas a la vista: una de letra suelta sobre celeste, una con fotografía, una con flores curvas y una con cuadros de tela. Adentro, las prendas van numeradas como en un manual.</p>${ficha(t)}${falta("cuántas ediciones hubo")}`), f(t, 5, "1/7"), f(t, 2, "7/13"), f(t, 3, "1/9"), f(t, 6, "9/13", { s: "align-self:end" }), f(t, 8, "1/13"), f(t, 4, "1/7"), f(t, 7, "7/13"))}</div></div>`;
  P["memorias-mineras"] = t => {
    const m = (k, i, c, int) => `<section class="me-tomo" style="--b:${c}"><div class="me-tapa">${f(t, i, "1/13", { ya: i < 2 })}<h2>${k}</h2></div>${g(int)}</section>`;
    return `${g(h1(t, "Memorias de sustentabilidad", "", "grid-column:1/-1"), x("1/7", `<p>Tres memorias de 2008 con la misma tapa: una nube de palabras de cada institución, compuesta en dos tonos. Cambian las palabras y el color.</p>`), x("9/13", ficha(t) + falta("tiraje y equipo")))}
      ${m("Minera Escondida", 1, "#00608c", f(t, 3, "1/7") + f(t, 4, "7/13") + f(t, 2, "3/11"))}${m("CEIM", 5, "#0d3f70", f(t, 6, "1/9") + f(t, 7, "9/13", { s: "align-self:end" }))}${m("Fundación Minera Escondida", 8, "#a85200", f(t, 9, "1/7") + f(t, 10, "7/13"))}`;
  };
  P["revista-musi"] = t => `<div class="de-pie der"><div>${f(t, 4, "1/13", { ya: 1 })}${g(f(t, 1, "1/9"), x("9/13", `<p>Cada par de páginas es distinto: una silueta magenta, un artículo en blanco sobre negro, recortes, una historieta y un mural.</p>${ficha(t)}${falta("números publicados y años")}`), f(t, 3, "1/13"), f(t, 6, "1/8"), f(t, 2, "8/13", { s: "align-self:end" }))}</div>${h1(t, "Revista MUSI Arte")}</div>`;
  P["nosetty"] = t => `<div class="no-carta">${f(t, 4, "1/13", { ya: 1 })}${f(t, 5, "1/13")}${f(t, 6, "1/13")}</div>${g(h1(t, "Nosetty", "", "grid-column:1/6"), x("6/10", `<p>Una carta con anillos, con la bandera italiana cortada en cuadros por todo el borde. Dibujo y fotografía conviven en la misma página.</p>${ficha(t)}`), x("10/13", falta("tamaño y número de páginas")), f(t, 1, "1/6"), f(t, 2, "6/13", { s: "margin-top:5vw" }), f(t, 3, "2/12"))}`;
  P["revista-outdoors"] = t => `<div class="ou-dos">${h1(t, "Revista Outdoors")}<section><h2>206</h2>${f(t, 4, "1/13", { ya: 1 })}${f(t, 6, "1/13")}${f(t, 5, "1/13")}</section><section><h2>208</h2>${f(t, 1, "1/13", { ya: 1 })}${f(t, 3, "1/13")}${f(t, 2, "1/13")}</section></div>${g(x("1/6", `<p>Esquí en la nieve; bicicleta en la tierra seca. Los títulos son enormes, de trazo fino, y se apoyan sobre la fotografía.</p>${ficha(t)}`), x("7/13", falta("equipo editorial y fechas de cada número")))}`;
  P["libro-oye-gabriela"] = t => `${g(h1(t, "Oye Gabriela", "", "grid-column:1/-1"))}<div class="oy-sobre">${f(t, 3, "1/13", { ya: 1, r: [16, 160, 1168, 566] })}<ol><li>Solapa</li><li>Contratapa</li><li>Lomo</li><li>Tapa</li><li>Solapa</li></ol></div>
    ${g(x("1/6", `<p>Una sola fotografía pasa por contratapa, lomo y tapa: una sala de lectura vacía, piso ajedrezado y alguien con los pies sobre la mesa. El título ocupa la parte oscura del muro.</p><p>Novela de Elisa Clark, Editorial Cuarto Propio.</p>`), x("8/13", ficha(t) + falta("quién tomó la fotografía")), f(t, 2, "1/9"), f(t, 4, "9/13", { s: "align-self:end" }), f(t, 5, "3/13", { pie: "Impreso." }), f(t, 6, "1/7"), f(t, 1, "7/13"))}`;
  P["papachago-new-york"] = t => `<div class="pa-dos">${h1(t, "Papachago y Papas New York")}<section>${f(t, 1, "1/13", { ya: 1 })}<p>Papachago: papas arriba, nombre al medio, cono abajo. A los lados, diez pruebas del nombre.</p>${f(t, 4, "1/13")}${f(t, 3, "1/13")}${f(t, 2, "1/13")}</section><section>${f(t, 5, "1/13", { ya: 1 })}<p>New York: el mismo cono dentro de un sello. A los lados, ocho pruebas del círculo.</p>${f(t, 9, "1/13")}${f(t, 8, "1/13")}${f(t, 7, "1/13")}</section></div>${g(f(t, 6, "1/9"), x("9/13", ficha(t) + falta("si las dos marcas son del mismo dueño")))}`;
  P["zitta-producciones"] = t => `<div class="zi-cuatro">${[[0, 0], [602, 0], [0, 402], [602, 402]].map(([X, Y], i) => f(t, 1, "1/13", { r: [X, Y, 598, 398], ya: 1, alt: `Logotipo caligráfico, versión ${i + 1}` })).join("")}</div>${g(h1(t, "Zitta Producciones", "", "grid-column:1/-1"), x("1/5", `<p>La palabra está escrita a pincel y la i es una gota magenta que cae. Cuatro versiones, sobre negro y sobre blanco.</p>${ficha(t)}`), f(t, 8, "5/13", { pie: "La ampolleta de pintura ilustra el lema de la productora: «El color de tus ideas»." }), f(t, 7, "1/7"), f(t, 5, "7/13"), f(t, 3, "1/9"), f(t, 4, "7/13", { s: "margin-top:-6vw;position:relative" }), f(t, 2, "1/6"), f(t, 6, "6/13"), x("1/6", falta("de quién es el dibujo de la letra")))}`;

  /* Comportamientos */
  const A = {};
  A["libro-accion-cerezo"] = (t, d) => {
    const libro = d.querySelector(".libro"), tomo = d.querySelector(".tomo"), hojas = [...d.querySelectorAll(".hoja")], pie = d.querySelector(".cz-pie");
    const dicho = ["La tapa.", "Página 1: el título.", "Páginas 2 y 3: quiénes hicieron el libro y nombre de la obra.", "Páginas 4 y 11. Las que van entre ambas no están aquí.", "Páginas 12 y 15: la obra en construcción. Faltan la 13 y la 14.", "Página 16.", "La contratapa."];
    let e = 0;
    const poner = () => {
      hojas.forEach((h, i) => { h.classList.toggle("vuelta", i < e); h.style.zIndex = i < e ? i + 1 : hojas.length - i; });
      tomo.dataset.e = e === 0 ? "ini" : e === hojas.length ? "fin" : "";
      d.querySelector('[data-ir="-1"]').disabled = e === 0; d.querySelector('[data-ir="1"]').disabled = e === hojas.length;
      pie.textContent = dicho[e];
    };
    const ir = n => { e = Math.max(0, Math.min(hojas.length, e + n)); poner(); };
    d.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => ir(+b.dataset.ir));
    tomo.onclick = ev => { const r = tomo.getBoundingClientRect(); ir(ev.clientX > r.left + r.width / 2 ? 1 : -1); };
    libro.onkeydown = ev => { const n = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (n) { ev.preventDefault(); ir(n); } };
    const c = d.querySelector(".cz-corte");
    c.onclick = () => { const on = libro.classList.toggle("cortado"); c.setAttribute("aria-pressed", on); c.textContent = on ? "Ver las marcas de imprenta" : "Ver el libro ya cortado"; };
    poner();
  };
  A["valdes-y-jerez"] = (t, d) => {
    const h = d.querySelector(".vj-hoja"), bs = [...d.querySelectorAll("button[data-fam]")];
    bs.forEach(b => b.onclick = () => {
      const on = b.getAttribute("aria-pressed") !== "true";
      bs.forEach(o => o.setAttribute("aria-pressed", on && o === b));
      h.classList.toggle("filtra", on);
      h.querySelectorAll(".signo").forEach(s => s.classList.toggle("si", on && s.dataset.fam === b.dataset.fam));
    });
  };
  const alPasar = (items, fn, m = "-50% 0px -49% 0px") => { const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && fn(e.target)), { rootMargin: m }); items.forEach(i => o.observe(i)); return () => o.disconnect(); };
  A["giganton"] = (t, d) => alPasar(d.querySelectorAll(".gi-paso"), p => { d.querySelector(".gi-banda").dataset.e = p.dataset.e; }, "-45% 0px -54% 0px");
  A["galmet-exposiciones"] = (t, d) => {
    const s = d.querySelector(".qu-escena"), m = d.querySelector(".qu-marco"), li = [...d.querySelectorAll(".qu-lado li")];
    const mover = () => { const r = s.getBoundingClientRect(), k = Math.max(0, Math.min(3, Math.floor(-r.top / (r.height - innerHeight) * 4))); m.dataset.e = k; li.forEach((l, i) => l.classList.toggle("va", i <= k)); };
    addEventListener("scroll", mover, { passive: true }); mover();
    return () => removeEventListener("scroll", mover);
  };
  A["revista-sml"] = (t, d) => { const bs = [...d.querySelectorAll(".sm-pila button")]; bs.forEach(b => b.onclick = () => bs.forEach(o => o.setAttribute("aria-expanded", o === b))); };
  A["yungay-historico"] = (t, d) => { const c = d.querySelector(".yu-cala"); c.querySelector("input").oninput = e => c.style.setProperty("--v", e.target.value + "%"); };

  const WA = "https://wa.me/56977400404";
  const boton = `<a class="boton lleno" href="${WA}" rel="noopener">Escribir por WhatsApp</a>`;
  /* Entrada igual para los 25: nombre, qué es, para quién, qué hizo Nous */
  const entrada = t => `<header class="entrada">
      <p class="ruta"><a href="#trabajos">Trabajos</a> <span aria-hidden="true">/</span> <a href="#${t.grupo}">${GRUPOS[t.grupo]}</a></p>
      <h1 tabindex="-1" class="nom tit ${DE_PIE(t) ? "pie" : ""}" style="${letra(t)}">${t.n}</h1>
      <p class="frase">${t.frase}</p>
      <dl class="datos"><div><dt>Para quién</dt><dd>${t.para}</dd></div><div><dt>Qué hizo Nous</dt><dd>${t.hizo}</dd></div></dl></header>`;
  const vecino = (s, rot, k) => `<a class="${k}" href="#/${s.id}"><span>${rot}</span><b class="nom ${DE_PIE(s) ? "pie" : ""}" style="${letra(s)}">${s.n}</b><span>${s.corto}</span></a>`;
  const salida = (t, [a, s]) => `<footer class="salida">
      <div class="pedir"><p>¿Necesitas algo parecido?</p>${boton}<a class="boton" href="tel:+56977400404">Llamar al +56 9 7740 0404</a></div>
      <nav class="vecinos" aria-label="Otros proyectos">${vecino(a, "Proyecto anterior", "ant")}${vecino(s, "Proyecto siguiente", "sig")}</nav>
      <p><a class="boton" href="#trabajos">Volver a todos los trabajos</a></p>
      ${pendientes.length ? `<div class="faltan">${pendientes.map(p => `<p class="hueco">[Nous: ${p}]</p>`).join("")}</div>` : ""}</footer>`;
  return {
    componer(t, v) {
      pendientes = [];
      const forma = P[t.id](t);
      return `<article class="rel r-${t.id}">${entrada(t)}<div class="forma">${forma}</div></article>${salida(t, v)}`;
    },
    activar: (t, d) => A[t.id]?.(t, d),
  };
})();
