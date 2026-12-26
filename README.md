# Nous Diseño · sitio web

Sitio de **Nous Diseño**, estudio de diseño y comunicación digital en Chile. Estático (HTML + CSS + JS), sin base de datos.

**En línea:** https://xsempiternus.github.io/nouse-diseno/

![Portada con las tres propuestas](docs/preview.png)

## Estado actual
La portada (`index.html`) presenta **tres propuestas de rediseño** para que Nous elija una. Se queda así hasta tener la decisión; después, la propuesta elegida pasa a ser el sitio definitivo.

| Propuesta | Idea | Carpeta |
|---|---|---|
| **El pliego** | Un libro que se despliega en una hoja de imprenta, se dobla y se hojea | `propuestas/pliego/` |
| **El índice** | Los 25 trabajos en una página; cada nombre toma la forma y el color de su pieza | `propuestas/indice/` |
| **La mesa** | Una mesa redonda que gira y acerca cada trabajo | `propuestas/mesa/` |

Las tres tienen modo claro y oscuro, funcionan en celular y respetan `prefers-reduced-motion`.

### Cómo elige Nous
1. Entra a una propuesta y toca **Elegir esta** en la barra de arriba.
2. Escribe en la ficha qué le gustó y qué cambiaría (opcional) y toca **Enviar respuesta**.
3. En el celular se abre el menú de compartir (WhatsApp, correo…); en el computador el link se copia solo y queda a la vista para copiarlo a mano.
4. Quien abre ese link ve en la portada un aviso con la propuesta elegida y sus notas, y la sección queda marcada como «La elegida por Nous».

El link tiene esta forma: `…/nouse-diseno/#eleccion=mesa&gusto=…&cambio=…` (valores `pliego`, `indice` o `mesa`). No se guarda nada en un servidor: la respuesta viaja en el link.

La primera vez que alguien abre la portada ve un aviso que explica esto. Al cerrarlo (o al enviar una respuesta) no vuelve a salir en ese navegador (`localStorage`, clave `nous-aviso-elegir`). No sale al abrir un link de respuesta.

Otras páginas, no enlazadas desde la portada:
- `propuestas/mesa/fondos.html`: prueba de La mesa con tres fondos en movimiento (Mantel, Luz y Trama).
- `version-anterior.html`: el primer sitio, con sus páginas en `trabajos/`. Se guarda como referencia.

## Cuando Nous decida
1. Pasar la propuesta elegida a la raíz como `index.html` y corregir sus rutas a `assets/` y `propuestas/fonts/`.
2. Si es La mesa, integrar el fondo elegido y quitar `fondos.html` y `js/prueba.js`.
3. Retirar la portada de propuestas, las dos no elegidas y la versión anterior (quedan en el historial de git).
4. Completar los datos marcados como `[Nous: ...]`: correo, dirección, equipo e historia.
5. Confirmar los permisos de los clientes y de las personas que aparecen en las fotos.
6. Quitar `noindex` para que Google muestre el sitio y conectar el dominio propio (nombre por confirmar).

## Correrlo en local
```bash
python3 -m http.server 8765    # o: npx serve .
# abrir http://localhost:8765
```
No se abre bien con doble clic (`file://`); hay que servir la carpeta.

## Estructura
```
index.html            portada oficial: las tres propuestas, botón «Elegir esta» y avisos
version-anterior.html el primer sitio: portada y secciones
propuestas/           pliego, indice y mesa, con sus letras y capturas
css/                  estilos (styles.css, project.css)
js/                   main, halftone, zoom, works, nav, quote, config.js y data.js (generados)
content/              fuente del contenido (JSON)
tools/                build.mjs, add-images.mjs, plantillas
trabajos/             páginas de proyecto (generadas)
assets/               imágenes optimizadas y marca
fonts/, vendor/       tipografías y GSAP 3.12.5 + ScrollTrigger (copias locales)
```

## Publicarlo
GitHub Pages publica la rama `main`: cada push actualiza el link en 1 o 2 minutos. No hay paso de build.

## Versión anterior
Lo que sigue describe solo `version-anterior.html` y `trabajos/`.

### Qué incluye
- Portada con fondo generativo de puntos (halftone en canvas).
- Escena de scroll con la ampolleta, fija y minimalista.
- 25 proyectos, cada uno con su propia página (`trabajos/<id>.html`) y galería con zoom.
- Secciones Nosotros, Áreas, Clientes y Contacto.
- Formulario de cotización con validación (envía por correo o a un servicio de formularios).
- Accesible: respeta `prefers-reduced-motion`, navegación por teclado, textos sin viudas.

### Editar el contenido
Todo el contenido vive en `content/`, separado del diseño.

| Qué | Dónde |
|---|---|
| Proyectos (título, categoría, cliente, texto, imágenes, orden) | `content/proyectos/<id>.json` |
| Contacto y formulario | `content/sitio.json` |
| Textos de portada y Nosotros | `version-anterior.html`, bajo el comentario `EDITAR` |

```bash
npm install          # una sola vez (instala sharp)
npm run imagenes     # optimiza fotos de content/nuevos/<id>/ a 400 y 1200 px
npm run build        # regenera js/data.js, js/config.js y trabajos/*.html
```
Guía paso a paso para no técnicos: [`LEEME-EDITAR.md`](LEEME-EDITAR.md).

### Formulario de cotización
Sin configuración, abre el correo del visitante con la cotización escrita. Para que llegue directo, crea un endpoint gratis (Formspree, Web3Forms) y pega la URL en `content/sitio.json` → `contacto.formulario`; luego `npm run build`.

### Ideas que quedaron pendientes
- **Easter egg del monito:** el personaje con boina y pincel que corre y escribe "Nous Diseño", escondido como sorpresa (no como intro ni fondo).
- Panel `/admin` (Decap CMS) para que Nous edite proyectos sin tocar archivos.
- Mover los textos de portada y Nosotros a `content/`.

## Créditos
Diseño y desarrollo: [Nikolas](https://github.com/xSempiternus). Tipografías bajo licencia OFL (`fonts/`).
