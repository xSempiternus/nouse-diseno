/* Todo en centímetros. Las medidas de libros, revistas, cartas, hojas y tarjetas salen de los
   archivos de imprenta; las que llevan `est` son estimadas y la ficha lo dice.
   p: piezas de la obra. filas: materiales. r = recorte [x0,y0,x1,y1].
   Qué es cada trabajo, para quién y su color: js/claro.js. Dónde va cada pieza: js/lugar.js. */
window.NOUS = (() => {
  const A = '../../assets/', I = 'img/';
  const s = (id, n, t = 1200) => `${A}${id}/${id}-${String(n).padStart(2, '0')}-${t}.webp`;
  const z = n => `${I}${n}.webp`;

  const sml = [16, 17, 18, 19, 20, 21, 22, 23, 24];
  const pag = n => z('cerezo-p' + String(n).padStart(2, '0'));

  const obras = [
    /* ---------------- Galería Metropolitana ---------------- */
    { id: 'galmet-exposiciones', tipo: 'afiche',
      texto: 'Un perro negro posa sobre un fondo blanco armado en un sitio baldío. El afiche recorta esa foto, pone el nombre en una franja negra y deja al perro donde estaba. Con los botones se compara el afiche con la foto original.',
      ficha: [['Quiltro', 'Herbert Mulanovich, 2 de octubre de 2021'], ['Texto', 'Rodrigo Quijano'], ['Arte Memoria Identidad', '27,9 × 43,2 cm, 2021']],
      est: 'El afiche Arte Memoria Identidad está a su medida (27,9 × 43,2 cm). La de Quiltro es estimada.',
      p: [{ s: z('quiltro'), w: 60, h: 45 }, { s: z('arte-memoria'), w: 27.9, h: 43.2 }] },
    { id: 'libro-galmet', tipo: 'libro',
      texto: 'Un libro bilingüe que separa los idiomas por color: el castellano en negro, el inglés en naranja, uno al lado del otro. La foto de la portada continúa en la parte de atrás.',
      ficha: [['Tamaño', '19,5 × 27,8 cm'], ['Diseño', 'Cristian Richardson'], ['Letra', 'Biblioteca, de Roberto Osses'], ['Imprenta', 'Andros Impresores, diciembre de 2017'], ['Ejemplares', '1.000']],
      p: [{ s: z('galmet-tapa'), w: 19.5, h: 27.8 }],
      tomos: [{ w: 19.5, h: 27.8, tapa: z('galmet-tapa'), pliegos: [3, 4, 5, 6, 7, 8].map(n => s('libro-galmet', n)) }] },
    { id: 'libro-accion-cerezo', tipo: 'libro',
      texto: 'Documenta la obra China Town, del artista Jorge Cerezo. La tapa es negra, con una estrella y el título en rojo. Por dentro, el texto va en dos columnas y las fotos llegan hasta el borde del papel.',
      ficha: [['Tamaño', '21 × 29,7 cm, 36 páginas'], ['Diseño', 'Cristián Richardson H.'], ['Letra', 'Australis, de Francisco Gálvez P.'], ['Imprenta', 'Editorial Valente, diciembre de 2011'], ['Ejemplares', '500']],
      nota: 'Así llegan las páginas a la imprenta: con un borde de sobra, cruces para calzar los colores y una tira para controlar la tinta. Después la guillotina corta todo eso. Con el botón «Ver cómo llega a la imprenta» se mira.',
      p: [{ s: z('cerezo-tapa'), w: 21, h: 29.7 }, { s: pag(12), w: 22.5, h: 31.2 }],
      tomos: [{ w: 21, h: 29.7, tapa: z('cerezo-tapa'), marcas: 1, pliegos: [[2, 3], [4, 5], [12, 13], [14, 15], [16, 17], [18, 19], [20, 21], [22, 23], [28, 29]].map(a => a.map(pag)) }] },

    /* ---------------- Libros y memorias ---------------- */
    { id: 'libro-eclipse', tipo: 'libro',
      texto: 'El libro es más ancho que alto y abierto mide medio metro: la noche ocupa casi todo ese ancho y el texto espera en la página blanca. Hay una sola página de color, naranja.',
      ficha: [['Tamaño', '25 × 21 cm, más ancho que alto'], ['Diseño', 'Cristian Richardson'], ['Letra', 'Biblioteca, de Roberto Osses'], ['Imprenta', 'A Impresores, septiembre de 2019'], ['Ejemplares', '1.000']],
      p: [{ s: z('eclipse'), w: 51, h: 21 }],
      tomos: [{ w: 25, h: 21, tapa: z('eclipse-tapa'), pliegos: [3, 4, 5, 6].map(n => s('libro-eclipse', n)) }] },
    { id: 'libro-oye-gabriela', tipo: 'sistema', letra: 'fina',
      texto: 'Una sola fotografía envuelve el libro: empieza en la parte de atrás, cruza el lomo y termina bajo el título. En las solapas el fondo pasa a negro y queda el texto.',
      ficha: [['Extendida', '44,5 × 21 cm'], ['Autora', 'Elisa Clark']],
      p: [{ s: z('gabriela'), w: 13.5, h: 21 }], heroe: 0,
      filas: [
        { f: [{ s: s('libro-oye-gabriela', 1), r: [0, .182, 1, .818], p: 'La portada extendida, de solapa a solapa.' }] },
        { a: .74, x: .26, f: [{ s: s('libro-oye-gabriela', 6), r: [.475, 0, 1, 1], p: 'El libro impreso.' }, { s: s('libro-oye-gabriela', 5), r: [0, 0, .333, 1] }, { s: s('libro-oye-gabriela', 5), r: [.672, 0, 1, 1] }] }] },
    { id: 'memorias-mineras', tipo: 'libro',
      texto: 'Tres memorias del mismo año con una sola idea de portada: las palabras de cada institución llenan la tapa, en un color cercano al del fondo. De una a otra cambian el color y las palabras; el orden se mantiene.',
      ficha: [['Tamaño', '21 × 29,7 cm'], ['Serie', 'Minera Escondida, CEIM y Fundación Minera Escondida'], ['Año', '2008']],
      p: [{ s: z('escondida'), w: 21, h: 29.7 }, { s: z('ceim'), w: 21, h: 29.7 }, { s: z('fme'), w: 21, h: 29.7 }],
      tomos: [
        { n: 'Escondida', w: 21, h: 29.7, tapa: z('escondida'), pliegos: [2, 3, 4].map(n => s('memorias-mineras', n)) },
        { n: 'CEIM', w: 21, h: 29.7, tapa: z('ceim'), pliegos: [6, 7].map(n => s('memorias-mineras', n)) },
        { n: 'FME', w: 21, h: 29.7, tapa: z('fme'), pliegos: [9, 10].map(n => s('memorias-mineras', n)) }] },
    { id: 'anuarios-imlp', tipo: 'libro',
      texto: 'El mismo colegio, otra portada cada vez: la fachada, un león de tinta, un árbol con el león en el tronco, un león en llamas y uno a medio dibujar.',
      ficha: [['Tamaño', '22 × 28 cm; el de 2020, 21,5 × 28'], ['Diseño', 'Cristián Richardson'], ['Letra', 'Australis (2014), Sánchez (2015 y 2017), Biblioteca (2020)'], ['Ejemplares', '100 cada año, de 2014 a 2020']],
      p: [{ s: z('imlp-2015-tapas'), w: 45, h: 28 }, { s: z('imlp-2014'), w: 22, h: 28 }, { s: z('imlp-2017'), w: 22, h: 28 }, { s: z('imlp-2021'), w: 21.5, h: 28 }, { s: z('imlp-2022'), w: 22, h: 28 }],
      tomos: [
        { n: '2014', w: 22, h: 28, tapa: z('imlp-2014'), pliegos: [] },
        { n: '2015', w: 22, h: 28, tapa: z('imlp-2015'), pliegos: [2, 3].map(n => s('anuarios-imlp', n)) },
        { n: '2017', w: 22, h: 28, tapa: z('imlp-2017'), pliegos: [] },
        { n: '2020', w: 21.5, h: 28, tapa: z('imlp-2021'), pliegos: [5, 6].map(n => s('anuarios-imlp', n)) },
        { n: '2022', w: 22, h: 28, tapa: z('imlp-2022'), pliegos: [8, 9].map(n => s('anuarios-imlp', n)) }], inicio: 1,
      filas: [{ a: .8, x: .2, f: [{ s: z('imlp-2017-tapas'), p: '2017: el árbol crece desde la tapa de atrás.' }] }] },

    /* ---------------- Revistas ---------------- */
    { id: 'revista-sml', tipo: 'pila',
      texto: 'Small Medium Large. El nombre no se mueve de número en número; lo que cambia es cuánto lo tapa la persona fotografiada.',
      ficha: [['Tamaño', '23,5 × 30 cm'], ['Números', '16 al 24']],
      p: sml.map((n, i) => ({ s: z('sml-' + n), w: 23.5, h: 30 })),
      numeros: { 16: 'Alan Faena', 17: 'Cristián Arriagada', 18: 'Spring Preview', 19: 'Farkas', 20: 'La madurez del Mago', 21: 'Lorenza Izzo', 22: 'Especial Espacio del Hombre', 23: 'Adiós a la banquetería', 24: 'Joaquín Niemann, Top One' },
      filas: [{ f: [{ s: s('revista-sml', 6), p: 'La foto toma la página completa; el texto, dos columnas.' }] }, { a: .64, x: .36, f: [{ s: s('revista-sml', 8) }] }, { a: .76, f: [{ s: s('revista-sml', 10) }] }] },
    { id: 'manual-de-estilo', tipo: 'libro',
      texto: 'La edición de temporada de SML. Las portadas se visten de lo que anuncian: letras recortadas para el verano, un género a cuadros para el otoño, cachemira para la primavera.',
      ficha: [['Tamaño', '23,5 × 30 cm'], ['Diseño', 'Cristián Richardson; con Mari Mackenna (4 y 5) y Vicenta Mendoza R. (6)'], ['Temporadas', 'Primavera-verano 2017-2018 a otoño-invierno 2019']],
      p: [{ s: z('mde-6'), w: 23.5, h: 30 }, { s: z('mde-4'), w: 23.5, h: 30 }],
      tomos: [
        { n: '4', w: 23.5, h: 30, tapa: z('mde-4'), pliegos: [s('manual-de-estilo', 2)] },
        { n: '5', w: 23.5, h: 30, tapa: z('mde-5'), pliegos: [s('manual-de-estilo', 4)] },
        { n: '6', w: 23.5, h: 30, tapa: z('mde-6'), pliegos: [s('manual-de-estilo', 6)] },
        { n: '7', w: 23.5, h: 30, tapa: z('mde-7'), pliegos: [] }], inicio: 2,
      filas: [{ a: .78, x: .22, f: [{ s: s('manual-de-estilo', 8), p: 'Más interiores.' }] }, { a: .62, f: [{ s: s('manual-de-estilo', 5) }] }] },
    { id: 'espacio-del-hombre', tipo: 'lugar',
      texto: 'La revista convertida en un lugar. Portadas, letras y retratos ampliados cubren los muros por fuera y el pasillo por dentro, suelo incluido.',
      ficha: [['Piezas', 'Muros, pasillo, afiche, pendones y entradas'], ['Lugar', 'Parque Bicentenario'], ['Fecha', '16 al 19 de agosto de 2018']],
      p: [{ s: z('edh-frontis'), w: 45, h: 30 }], est: 'Sobre la mesa hay solo una foto: el original ocupa un recinto entero.' },
    { id: 'revista-outdoors', tipo: 'libro',
      texto: 'Revista de aventura. La foto manda y el titular busca el hueco que deja: el cielo, la nieve, el agua de una ola.',
      ficha: [['Tamaño', '21,5 × 28 cm'], ['Dirección de arte y diseño', 'Cristián Richardson (número 208)'], ['Imprenta', 'A Impresores (número 208)']],
      p: [{ s: z('outdoors-206'), w: 21.5, h: 28 }, { s: z('outdoors-208'), w: 21.5, h: 28 }],
      tomos: [{ n: '206', w: 21.5, h: 28, tapa: z('outdoors-206'), pliegos: [5, 6].map(n => s('revista-outdoors', n)) }, { n: '208', w: 21.5, h: 28, tapa: z('outdoors-208'), pliegos: [2, 3].map(n => s('revista-outdoors', n)) }], inicio: 1 },
    { id: 'revista-musi', tipo: 'libro',
      texto: 'Cada par de páginas cambia según la obra que lleva: una silueta magenta, un cómic en blanco y negro, un poema en columna angosta junto a un mural.',
      ficha: [['Tamaño', '21,6 × 27,9 cm'], ['Diseño', 'Cristián Richardson'], ['Año', '2010']],
      p: [{ s: z('musi'), w: 21.6, h: 27.9 }],
      tomos: [{ w: 21.6, h: 27.9, tapa: z('musi'), pliegos: [2, 3, 4, 6].map(n => s('revista-musi', n)) }] },

    /* ---------------- Barrio Yungay ---------------- */
    { id: 'yungay-historico', tipo: 'fierro',
      ficha: [['Lugar', 'Casona Cruz Montt, edificio de 1924'], ['Tarjetas', '9 × 5 cm, tres colores'], ['Letra', 'Copperplate y Pluto Sans']],
      p: [{ s: z('yungay-fronton'), w: 40, h: 21 }, { s: z('yungay-ornamentos'), w: 27.9, h: 29.3 }, { s: z('yungay-placa'), w: 40, h: 17.4 }, { s: z('yungay-tarjeta-negra'), w: 9, h: 5 }, { s: z('yungay-tarjeta-cafe'), w: 9, h: 5 }, { s: z('yungay-tarjeta-roja'), w: 9, h: 5 }],
      est: 'Las tarjetas están a su medida. Las fotos, la hoja y la placa, estimadas.' },
    { id: 'el-cucurucho', tipo: 'sistema', letra: 'fina',
      texto: 'El nombre es un trazo parejo, del grosor de un tubo de neón, y termina siéndolo: la misma línea va en papel, en la puerta y encendida sobre el ladrillo. El signo es un cono en espiral que sale de una caja.',
      ficha: [['Rubro', 'Centro cultural barrial, Barrio Yungay'], ['Color', 'Rojo, en papel y en neón']], est: 'Medida estimada.',
      p: [{ s: z('cucurucho-logo'), noche: z('cucurucho-noche'), w: 36, h: 24, cabe: 1 }], heroe: 0,
      filas: [
        { f: [{ s: s('el-cucurucho', 10), r: [.502, 0, 1, 1], p: 'El neón en el local.' }, { s: s('el-cucurucho', 1), r: [.502, 0, 1, .498] }] },
        { a: .82, x: .18, f: [{ s: s('el-cucurucho', 2), r: [.503, 0, 1, .497], p: 'El signo repetido como estampado.' }, { s: s('el-cucurucho', 2), r: [0, .503, .497, 1] }] },
        { a: .6, f: [{ s: s('el-cucurucho', 4), r: [.502, .503, .812, 1], p: 'Prueba sobre la puerta.' }, { s: s('el-cucurucho', 4), r: [.502, 0, 1, .497] }] },
        { a: .84, x: .16, f: [{ s: s('el-cucurucho', 9), p: 'Publicaciones para redes.' }] }] },

    /* ---------------- De comer ---------------- */
    { id: 'giganton', tipo: 'letrero',
      ficha: [['Medida del letrero', '[Nous: medida]'], ['Letras', 'De caja, con luz por dentro'], ['Local', '[Nous: dirección y quién fabricó las letras]']],
      est: 'La G está sobre la mesa a un tamaño estimado.',
      p: [{ s: z('giganton-g'), w: 79, h: 82, suelta: 1 }, { s: z('giganton-ticket'), w: 18, h: 9 }] },
    { id: 'nosetty', tipo: 'libro',
      texto: 'La carta va anillada. El borde verde, blanco y rojo recorre todas las páginas; adentro, cada familia de productos tiene su propio fondo.',
      ficha: [['Tamaño', '22 × 32 cm, 26 páginas'], ['Encuadernación', 'Anillado'], ['Año', '2024']],
      p: [{ s: z('nosetty'), w: 22, h: 32 }],
      tomos: [{ w: 22, h: 32, tapa: z('nosetty'), pliegos: [4, 5, 6].map(n => s('nosetty', n)) }] },
    { id: 'la-foca', tipo: 'sistema', letra: 'gruesa',
      texto: 'El humor está en las palabras: «Afrutillate», «Elimonate», «Achocolatonate». El sello azul de la foca las firma todas.',
      ficha: [['Piezas', 'Logotipo, vasos, carta, pendones, vitrinas']], est: 'Medida de la carta estimada.',
      p: [{ s: z('foca-logo'), w: 31, h: 20 }, { s: z('foca-historia'), w: 22, h: 32 }, { s: z('foca-carta'), w: 22, h: 32 }], heroe: 0,
      filas: [
        { f: [{ s: s('la-foca', 2), p: 'Cuatro sabores, cuatro verbos.' }] },
        { a: .74, x: .26, f: [{ s: s('la-foca', 3), r: [.503, 0, 1, .497] }, { s: s('la-foca', 3), r: [0, .503, .497, 1], p: 'Vasos y envases.' }] },
        { f: [{ s: s('la-foca', 14), p: 'El local montado.' }, { s: s('la-foca', 15) }] },
        { a: .6, f: [{ s: s('la-foca', 11), p: 'Dos páginas de la carta.' }] },
        { a: .7, x: .3, f: [{ s: s('la-foca', 7), r: [0, 0, .593, .497], p: 'Vitrina.' }, { s: s('la-foca', 7), r: [.597, 0, 1, .497] }] }] },
    { id: 'papachago-new-york', tipo: 'sistema', letra: 'gruesa',
      texto: 'Dos marcas para el mismo producto. Una dibuja el cucurucho suelto; la otra lo encierra en un escudo. A los lados de cada hoja quedaron las versiones que no siguieron.',
      ficha: [['Piezas', 'Logotipos, adhesivos y envases']], est: 'Medida estimada.',
      p: [{ s: z('papachago'), w: 14, h: 14, redonda: 1 }, { s: z('newyork'), w: 14, h: 14, redonda: 1 }],
      filas: [
        { f: [{ s: s('papachago-new-york', 1), p: 'Papachago: diez pruebas alrededor de la elegida.' }] },
        { a: .74, x: .26, f: [{ s: s('papachago-new-york', 4) }, { s: s('papachago-new-york', 3) }] },
        { f: [{ s: s('papachago-new-york', 5), p: 'New York: ocho escudos y el que quedó.' }] },
        { a: .74, f: [{ s: s('papachago-new-york', 9) }, { s: s('papachago-new-york', 8) }] }] },

    /* ---------------- Firmas ---------------- */
    { id: 'valdes-y-jerez', tipo: 'pruebas',
      ficha: [['Letra', 'Biblioteca Sans'], ['Color', 'Dorado y gris'], ['Tarjeta', '9 × 5 cm']],
      p: [{ s: z('vj-2'), w: 27.9, h: 21.8 }, { s: z('vj-3'), w: 27.9, h: 21.8 }, { s: z('vj-5'), w: 27.9, h: 21.8 }, { s: z('vj-tarjeta-azul'), w: 9, h: 5 }, { s: z('vj-tarjeta-blanca'), w: 9, h: 5 }] },
    { id: 'be-good', tipo: 'sistema', letra: 'gruesa',
      texto: 'La segunda «o» sube y se vuelve una sonrisa. El gesto se repite después en las tarjetas y en los recortes de foto.',
      ficha: [['Manual', '27,9 × 21,6 cm, 18 láminas'], ['Color', 'Azul y verde agua']],
      p: [{ s: z('bg-logo'), w: 28, h: 20 }, { s: z('bg-9'), w: 27.9, h: 21.6 }], heroe: 0,
      filas: [
        { f: [{ s: s('be-good', 1), p: 'La marca en uso.' }] },
        { a: .74, x: .26, f: [{ s: z('bg-4'), r: [.12, .62, 1, .84], p: 'Del texto recto a la letra que sube.' }] },
        { a: .62, f: [{ s: s('be-good', 3), r: [0, 0, .553, .498], p: 'Tarjetas.' }, { s: s('be-good', 2), r: [0, 0, .333, .53] }] }] },
    { id: 'zitta-producciones', tipo: 'sistema', letra: 'fina',
      texto: 'Un nombre de trazo caligráfico, con la «i» convertida en una gota de color. Funciona sobre blanco y sobre negro, y firma en una esquina las fotos de cada evento.',
      ficha: [['Versiones', 'Cuatro, sobre blanco y sobre negro'], ['Redes', 'Piezas para eventos y efemérides, 2025']], est: 'Medida estimada.',
      p: [{ s: z('zitta-dia'), noche: z('zitta-noche'), w: 24, h: 16 }], heroe: 0,
      filas: [
        { f: [{ s: s('zitta-producciones', 7), r: [.467, 0, 1, 1], p: 'Día del Libro, 23 de abril de 2025.' }, { s: s('zitta-producciones', 8), r: [.467, 0, 1, 1] }] },
        { a: .74, x: .26, f: [{ s: s('zitta-producciones', 6), p: 'Un evento, con la firma en la esquina.' }] },
        { a: .58, f: [{ s: s('zitta-producciones', 2) }] }] },

    /* ---------------- Pantallas y cancha ---------------- */
    { id: 'web-ewox', tipo: 'pantalla', texto: 'Todas las secciones comparten la misma cabecera; debajo, cada una se ordena distinto.', secciones: ['Inicio', 'Empresa', 'Servicios', 'Productos', 'Proyectos', 'Noticias'], ficha: [['Pieza', 'Sitio web corporativo']],
      p: [{ s: z('ewox-b'), w: 29.7, h: 16.6 }] },
    { id: 'web-termoservicios', tipo: 'pantalla', texto: 'El catálogo de productos y el servicio técnico tienen cada uno su propia sección.', secciones: ['Inicio', 'Nosotros', 'Servicios', 'Servicio técnico', 'Productos', 'Ficha de producto'], ficha: [['Pieza', 'Sitio web con catálogo']],
      p: [{ s: z('termo-pantalla'), w: 29.7, h: 16.6 }] },
    { id: 'web-imprenta-los-heroes', tipo: 'pantalla', texto: 'El rojo de la marca hace de marco y el producto queda sobre blanco.', secciones: ['Inicio', 'Contacto', 'Productos', 'Nosotros', 'Nosotros, detalle', 'RSE'], ficha: [['Pieza', 'Sitio web con tienda']],
      p: [{ s: z('heroes-pantalla'), w: 29.7, h: 16.6 }] },
    { id: 'facup-chile-2023', tipo: 'fotos',
      texto: 'La cámara va del partido a lo que pasa alrededor: la espera en el pasto, una zapatilla suelta, el abrazo en ronda.',
      ficha: [['Serie', '8 fotografías'], ['Gráfica', 'Rótulo «FA Cup Chile STGO» sobre la imagen'], ['Año', '2023']], est: 'Copias de medida estimada.',
      p: [{ s: s('facup-chile-2023', 1), w: 48, h: 32 }, { s: s('facup-chile-2023', 2), w: 23.4, h: 15.6 }, { s: s('facup-chile-2023', 6), w: 23.4, h: 15.6 }],
      filas: [
        { f: [{ s: s('facup-chile-2023', 1) }] },
        { a: .5, x: .5, f: [{ s: s('facup-chile-2023', 2) }] },
        { f: [{ s: s('facup-chile-2023', 3) }, { s: s('facup-chile-2023', 6) }] },
        { a: .66, f: [{ s: s('facup-chile-2023', 8) }] },
        { a: .84, x: .16, f: [{ s: s('facup-chile-2023', 5) }, { s: s('facup-chile-2023', 4) }] },
        { a: .58, f: [{ s: s('facup-chile-2023', 7) }] }] }
  ];
  return { obras, s, z };
})();
