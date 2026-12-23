/* Lo que cualquiera necesita saber de cada trabajo, antes de cómo se cuenta.
   nombre, que (rótulo corto), frase (qué es), para (quién), hizo (solo lo que consta en créditos o archivos),
   color: [fondo, texto, tono], tomado de la obra. mini: imagen de la lista [archivo, ancho, alto]. */
(() => {
  const N = window.NOUS, z = N.z;
  N.tipos = [
    { id: 'logos', nombre: 'Logos y marcas' },
    { id: 'letreros', nombre: 'Letreros y gráfica' },
    { id: 'libros', nombre: 'Libros y revistas' },
    { id: 'webs', nombre: 'Sitios web' }
  ];
  const T = {
    'la-foca': ['logos', 'La Foca', 'Logo, vasos y carta de una heladería', 'La marca completa de una heladería y cafetería.', 'La Foca, heladería y cafetería', 'El rediseño del logo, la identidad y la comunicación en los locales.', ['#1b479a', '#ffffff', '#1b479a'], ['foca-logo', 31, 20]],
    'papachago-new-york': ['logos', 'Papachago y New York', 'Logos de dos marcas de papas fritas', 'Los logos y envases de dos marcas de papas fritas.', 'Papachago y Papas New York', 'Los dos logos, los adhesivos y los envases.', ['#c2361a', '#ffffff', '#e0702a'], ['papachago', 20, 20]],
    'el-cucurucho': ['logos', 'El Cucurucho', 'Logo de un centro cultural', 'El logo de un centro cultural de barrio, que terminó siendo un letrero de neón.', 'El Cucurucho, centro cultural del Barrio Yungay', 'El logo, sus versiones y publicaciones para redes.', ['#840d24', '#ffffff', '#b01232'], ['cucurucho-logo', 36, 24]],
    'yungay-historico': ['logos', 'Yungay Histórico', 'Logo de una casona de 1924', 'El logo de una casona antigua, dibujado a partir de los adornos de su propia fachada.', 'Yungay Histórico, centro cultural en la Casona Cruz Montt', 'El logo, las tarjetas, la placa y publicaciones para redes.', ['#4a2818', '#fff3e4', '#9a5a2e'], ['yungay-marca', 24, 32]],
    'be-good': ['logos', 'Be Good', 'Logo y manual de marca', 'Una marca con una sonrisa escondida en la segunda «o».', 'Be Good', 'El logo, las tarjetas y el manual que explica cómo usar la marca.', ['#7fe3cd', '#06285c', '#12a58c'], ['bg-logo', 28, 20]],
    'valdes-y-jerez': ['logos', 'Valdés & Jerez', 'Logo de un estudio jurídico', 'El logo de un estudio jurídico, con todas las pruebas que se hicieron para llegar a él.', 'Valdés & Jerez, estudio jurídico', 'El logo, las tarjetas y la papelería.', ['#232a3e', '#f4e6bd', '#a98431'], ['vj-final', 32, 20]],
    'zitta-producciones': ['logos', 'Zitta', 'Logo de una productora de eventos', 'El logo de una productora de eventos, escrito como a pincel.', 'Zitta Producciones', 'El logo en cuatro versiones y publicaciones para redes.', ['#bf0b5b', '#ffffff', '#e0167a'], ['zitta-dia', 30, 20]],

    giganton: ['letreros', 'Gigantón', 'Letrero luminoso de un local de comida', 'El letrero luminoso de un local de comida, montado en una noche.', 'Gigantón, local de comida', 'El logo, la gráfica del local y el ticket.', ['#170d15', '#ffffff', '#ec008c'], ['giganton-g', 26, 27]],
    'galmet-exposiciones': ['letreros', 'Quiltro', 'Dos afiches para una galería de arte', 'Dos afiches de una galería de arte: uno para una exposición y otro para un concurso.', 'Galería Metropolitana', 'El diseño de los dos afiches.', ['#6f3a27', '#ffffff', '#8a5a3a'], ['quiltro', 42, 31.5]],
    nosetty: ['letreros', 'Nosetty', 'Carta de una cafetería', 'La carta de una cafetería italiana, con 26 páginas de comida y postres.', 'Nosetty, cafetería italiana', 'El diseño de la carta 2024.', ['#07649a', '#ffffff', '#e3007e'], ['nosetty', 22, 32]],
    'espacio-del-hombre': ['letreros', 'Espacio del Hombre', 'Muros y afiches de una feria', 'Los muros, el pasillo y los afiches de una feria de cuatro días en un parque.', 'Revista SML', 'La gráfica del recinto, el afiche y los pendones.', ['#f1df12', '#14140c', '#a89600'], ['edh-frontis', 42, 28]],
    'facup-chile-2023': ['letreros', 'FA Cup Chile', 'Fotos de un campeonato infantil', 'Las fotos de un campeonato de fútbol infantil, con el rótulo del torneo.', 'FA Cup Chile', 'La serie de fotografías y el rótulo.', ['#356d1c', '#ffffff', '#4e9a2b'], null],

    'revista-sml': ['libros', 'Revista SML', 'Nueve números de una revista', 'Una revista chilena de estilo para hombres. Aquí hay nueve números.', 'Revista SML', 'El diseño de la revista.', ['#6a2a1d', '#ffffff', '#9a4a34'], ['sml-19', 23.5, 30]],
    'manual-de-estilo': ['libros', 'Manual de Estilo', 'Revista de moda, cuatro ediciones', 'La edición de moda de la revista SML, una por temporada.', 'Revista SML', 'El diseño, junto a Mari Mackenna en las ediciones 4 y 5 y a Vicenta Mendoza R. en la 6.', ['#22347f', '#ffffff', '#3a55c4'], ['mde-6', 23.5, 30]],
    'revista-outdoors': ['libros', 'Revista Outdoors', 'Revista de montaña y aventura', 'Una revista de montaña, viajes y deporte al aire libre.', 'Revista Outdoors', 'El diseño de la revista y, en el número 208, también la dirección de arte.', ['#0d5f78', '#ffffff', '#1a86a6'], ['outdoors-206', 21.5, 28]],
    'revista-musi': ['libros', 'Revista MUSI', 'Revista de arte', 'Una revista de arte que reúne pintura, cómic, foto y poesía.', 'MUSI', 'El diseño de la revista.', ['#1fa3dc', '#04121b', '#1583b5'], ['musi', 21.6, 27.9]],
    'anuarios-imlp': ['libros', 'Anuarios IMLP', 'Cinco anuarios de un colegio', 'Los libros de fin de año de un colegio, con una portada distinta para cada generación.', 'Instituto Miguel León Prado', 'El diseño y el armado de las páginas de cinco anuarios.', ['#86d8a8', '#0c2417', '#2c9a5e'], ['imlp-2015', 22, 28]],
    'memorias-mineras': ['libros', 'Memorias de sustentabilidad', 'Informes anuales de tres instituciones', 'Los informes de un año de trabajo de una minera y dos fundaciones.', 'Minera Escondida, CEIM y Fundación Minera Escondida', 'El diseño de las tres memorias.', ['#0b3350', '#ffffff', '#0073ad'], ['escondida', 21, 29.7]],
    'libro-accion-cerezo': ['libros', 'Acción Cerezo', 'Libro de arte', 'Un libro sobre la obra China Town, del artista Jorge Cerezo.', 'Galería Metropolitana', 'El diseño del libro completo.', ['#b0151b', '#ffffff', '#d8232a'], ['cerezo-tapa', 21, 29.7]],
    'libro-galmet': ['libros', 'Galería Metropolitana 2011–2017', 'Libro de una galería de arte', 'Un libro con siete años de exposiciones de una galería de arte.', 'Galería Metropolitana', 'El diseño del libro completo.', ['#46566a', '#ffffff', '#c8642a'], ['galmet-tapa', 19.5, 27.8]],
    'libro-eclipse': ['libros', 'Eclipse Solar 2019', 'Libro de fotografía', 'Un libro de fotos del eclipse de sol de 2019 en Vicuña.', 'Latitud Press Ediciones', 'El diseño del libro completo.', ['#0e0d10', '#f6efe4', '#d9731c'], ['eclipse-tapa', 25, 21]],
    'libro-oye-gabriela': ['libros', 'Oye Gabriela', 'Portada de un libro', 'La portada de un libro de Elisa Clark.', 'Editorial Cuarto Propio', 'La portada completa: frente, lomo, parte de atrás y solapas.', ['#382818', '#f7ead6', '#96703f'], ['gabriela', 13.5, 21]],

    'web-ewox': ['webs', 'Ewox', 'Sitio web de transporte eléctrico', 'El sitio web de una empresa de transporte eléctrico.', 'Ewox', 'El diseño del sitio web.', ['#2b4fa8', '#ffffff', '#2b4fa8'], ['ewox-pantalla', 38, 21.2]],
    'web-termoservicios': ['webs', 'Termoservicios', 'Sitio web de climatización', 'El sitio web de una empresa de climatización, refrigeración y electricidad.', 'Termoservicios', 'El diseño del sitio web.', ['#b8421c', '#ffffff', '#d3542a'], ['termo-pantalla', 38, 21.2]],
    'web-imprenta-los-heroes': ['webs', 'Imprenta Los Héroes', 'Sitio web de una imprenta', 'El sitio web de una imprenta de Melipilla que vende en línea.', 'Imprenta Los Héroes', 'El diseño del sitio web.', ['#bb2430', '#ffffff', '#d53a48'], ['heroes-pantalla', 38, 21.2]]
  };
  const por = Object.fromEntries(N.obras.map(o => [o.id, o]));
  N.obras = Object.entries(T).map(([id, [tema, titulo, que, frase, para, hizo, color, mini]]) => Object.assign(por[id], {
    tema, titulo, que, frase, para, hizo, color,
    mini: mini ? { s: z(mini[0]), w: mini[1], h: mini[2] } : { s: N.s(id, 1), w: 42, h: 28 }
  }));
})();
