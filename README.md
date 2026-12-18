# Elige el destino. Rompe la ruta. — Portfolio

Portfolio personal interactivo · Publicidad y RRPP → datos, banca, inversión y consultoría.

> **El destino está claro. La ruta es lo que me hace diferente.**

---

## 1. Cómo abrirlo

**Opción A, la más rápida.** Haz doble clic en `index.html`. Funciona sin instalar nada: las fuentes y GSAP van incluidos en el proyecto.

**Opción B, recomendada para trabajar en VS Code.**
1. Abre la carpeta `the-scenic-route` en VS Code.
2. Instala la extensión **Live Server** (de Ritwick Dey).
3. Clic derecho en `index.html` → **Open with Live Server**.

**Opción C, desde la terminal** (necesita Node.js):

```bash
npm start
```

Y abre `http://localhost:5173`.

---

## 2. Qué hay en la web

| Escena | Ruta | Interacción |
|---|---|---|
| **La salida** (intro) | `#/` | Interior de coche a la hora azul con Nueva York al fondo. Hay que **mantener pulsado START ENGINE**: el cuentarrevoluciones sube, el motor suena, los limpiaparabrisas barren y el coche arranca. |
| **La ruta** (mapa) | `#/ruta` | Ciudad nocturna en 2,5D. Se entra por la punta estrecha de la isla (el distrito financiero) y la carretera se abre hacia el resto de la ciudad y, al fondo, Nueva York. Cualquier área se abre directamente, sin orden obligatorio. Al pasar por encima (o con un primer toque en móvil) un destino se ilumina en champán y muestra sus conexiones. El coche se queda donde lo dejaste: volver al mapa no reinicia la ruta. Estados: disponible / seleccionada / visitada. Arriba a la derecha, **¿Seguimos? · Nueva York, quizá · Hablemos →** lleva a contacto (no es un sexto destino). Incluye la tarjeta de **Trayectoria · Experiencia laboral**. |
| **01 · Datos, Negocio y Finanzas** | `#/area/datos` | Rascacielos de cristal, directorio del edificio y un **ascensor** con las 4 fases: Observar, Cuestionar, Interpretar y Aplicar. Cada planta enlaza con el apartado concreto de cada investigación. |
| **02 · Marcas y Estrategia** | `#/area/marcas` | Calle de escaparates que se arrastra. Cada marca tiene su rótulo, sus colores y su tipografía. |
| **03 · Comunicación y Publicidad** | `#/area/comunicacion` | Avenida de pantallas publicitarias. Las pantallas con proyecto se encienden al pasar por encima. |
| **04 · Experiencias y Storytelling** | `#/area/experiencias` | Restaurante con tres mesas reservadas, velas y tarjetas de mesa. |
| **05 · Impacto y Nuevas Perspectivas** | `#/area/impacto` | Muro urbano. Con la **linterna** aparece la segunda lectura del objeto. |
| **Proyectos** | `#/proyecto/<id>` | Cada tipo tiene su propia puesta en escena (ver abajo), con navegación anterior/siguiente, botón de compartir y conexiones con otras áreas. |
| **Perfil** | `#/perfil` | Amanecer mediterráneo (el contraste con la noche de la ciudad), un carné de conducir que se gira, "Dos carriles, una dirección" y el manifiesto de ambición. |
| **¿Seguimos?** (contacto) | `#/contacto` | Un sobre lacrado delante de la ventana de Nueva York. Al abrirlo sale la invitación con el correo y LinkedIn. Incluye el botón **Enseñárselo a alguien**. |

### Puestas en escena de los proyectos
- **Nutella I y II** → pantalla gigante con la paleta de cada exploración (son independientes).
- **Cartel Erasmus** → el cartel enmarcado, ampliable.
- **TOUS, Doctor i, Demiurg, NØISE, Mantequerías Pirenaicas** → cada uno con su propio universo de marca: colores, tipografía y detalles.
- **El Sueño de Marie** → se abre un telón y **empieza con el vídeo**.
- **Horóscopo Donettes** → rueda del zodiaco giratoria: cada "casa" revela una parte del evento.
- **Cáritas** → se mantiene pulsado para revelar el mensaje de la campaña.
- **Funko Pop** → comparador deslizante "Lo que ves / Lo que dice".
- **Investigaciones estadísticas** → informe en papel con índice lateral.
- **Bank of America y Fidelity** → marcadas claramente como **simulaciones profesionales formativas, no como puestos de trabajo**.

### Mecánica de "siguiente nivel": la caja de cambios
Abajo a la izquierda hay una palanca de cambios. Cada área visitada sube una marcha (*"Cada marcha se gana. Ninguna se salta."*). Con las cinco áreas recorridas se desbloquea la **6ª marcha** en contacto. El progreso se guarda en el navegador: quien vuelve ve *"Has vuelto. Te esperaba en 3ª marcha."*, y el contador de abajo («NN/16 proyectos · N/5 áreas») le anima a completar la ruta. El botón **Mapa** de arriba vuelve siempre al mapa principal.

---

## 3. Cómo completar el contenido (lo único que tienes que tocar)

Todo el texto está en **`js/content.js`**.

1. Busca cada `TBD("...")` y sustitúyelo por tu texto entre comillas:
   ```js
   body: TBD("Contexto")          // antes
   body: "Nutella quería..."      // después
   ```
   Para escribir varios párrafos, sepáralos con una línea en blanco usando `\n\n`.
2. En `SR.config` pon tu **nombre**, **correo** y **LinkedIn**, y opcionalmente tu **foto** (`assets/img/retrato.jpg`).
3. Imágenes y PDF de cada proyecto: guárdalos en `assets/projects/<id>/` y añádelos a `media`:
   ```js
   media: [
     { type: "image", src: "assets/projects/tous/01.jpg", caption: "Key visual" },
     { type: "video", src: "assets/projects/tous/spot.mp4" },
     { type: "pdf",   src: "assets/projects/tous/presentacion.pdf", caption: "Presentación completa" }
   ]
   ```
4. **Vídeo de El Sueño de Marie** (opcional): ahora la pantalla de cine muestra la portada de La Llegenda. Si recuperas el vídeo, guárdalo como `assets/video/el-sueno-de-marie.mp4` y en `content.js` cambia `video: null` por `video: { src: "assets/video/el-sueno-de-marie.mp4" }`.
5. `showPending` ya está en **`false`**: todo el contenido está relleno. Si añades un proyecto nuevo con huecos `TBD(...)`, ponlo en `true` para verlos marcados.

> Mientras `showPending` sea `true`, la web marca con un recuadro discontinuo cada sitio que falta. No se ha inventado ningún dato de los proyectos.

**Consejos para los recursos:** imágenes en JPG o WebP de unos 2000 px de ancho como máximo y por debajo de 500 KB. Vídeo en MP4 (H.264) a 1080p.

---

## 4. Estructura

```
the-scenic-route/
├── index.html
├── css/
│   ├── fonts.css            Archivo + Fraunces incrustadas (licencia OFL)
│   ├── base.css             colores, tipografía, transición, grano
│   ├── hud.css              cabecera, caja de cambios, menú móvil
│   ├── intro.css · map.css · areas.css · project.css · profile-contact.css
├── js/
│   ├── content.js           ← TODO EL CONTENIDO
│   ├── core/
│   │   ├── utils.js         utilidades, iconos, compartir
│   │   ├── state.js         progreso guardado (marchas, proyectos vistos)
│   │   ├── audio.js         sonido sintetizado con Web Audio (motor, cambios…)
│   │   ├── city.js          generador de skyline nocturno
│   │   ├── transition.js    carretera + señal de salida
│   │   ├── hud.js
│   │   └── router.js        rutas con # (enlaces directos y botón Atrás)
│   ├── views/               intro, map, areas, project, profile, contact
│   └── app.js
├── vendor/gsap.min.js
└── assets/                  img/ · video/ · projects/<id>/
```

**Tecnología:** HTML, CSS y JavaScript sin compilación, más GSAP para las animaciones. Todo lo visual (la ciudad, el mapa y las carreteras) se genera con canvas, así que no hay imágenes de archivo ni de baja resolución. No se usa Three.js porque no aportaba lo suficiente para lo que pesa.

---

## 5. Accesibilidad y rendimiento
- Navegación completa con teclado. **Esc** sube un nivel. El botón de arranque se mantiene con Espacio o Intro.
- Respeta *reducir movimiento* del sistema: las transiciones pasan a ser fundidos.
- El sonido solo se activa tras una interacción y se puede silenciar con el altavoz de arriba a la derecha.
- Las animaciones se pausan con la pestaña oculta. Los canvas limitan la densidad de píxeles.
- Adaptado a ordenador, tablet y móvil.

## 6. Publicarla
Es una web estática: arrastra la carpeta a **Netlify Drop** (app.netlify.com/drop) o súbela a **GitHub Pages** o **Vercel**. No necesita servidor.
