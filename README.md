# Portafolio de Viviana Sosa Jaén

Sitio web oficial del portafolio fotográfico de **Viviana Sosa Jaén** (Matanzas, Cuba): bodas, quinceañeras, maternidad, familia y retratos editoriales.

- **Sitio publicado:** https://vivianasosajaen.pages.dev
- **Dominio canónico:** `https://vivianasosajaen.pages.dev` (lo usan los `canonical`, `og:url`, JSON-LD y sitemaps)
- **WhatsApp:** +53 5243 3818 → `https://wa.me/5352433818`
- **Idioma:** español (`<html lang="es">`)

---

## Índice

1. [Stack y estructura](#stack-y-estructura)
2. [Puesta en marcha](#puesta-en-marcha)
3. [Mapa del sitio](#mapa-del-sitio)
4. [Sistema de diseño](#sistema-de-diseño)
5. [Imágenes: reglas del proyecto](#imágenes-reglas-del-proyecto)
6. [**Cómo agregar una foto nueva**](#cómo-agregar-una-foto-nueva)
7. [Reemplazar o eliminar una foto](#reemplazar-o-eliminar-una-foto)
8. [Crear una página nueva tipo landing](#crear-una-página-nueva-tipo-landing)
9. [Regenerar la imagen Open Graph](#regenerar-la-imagen-open-graph)
10. [SEO y datos estructurados](#seo-y-datos-estructurados)
11. [Accesibilidad](#accesibilidad)
12. [Scripts y validación](#scripts-y-validación)
13. [Despliegue](#despliegue)
14. [Licencia y créditos](#licencia-y-créditos)

---

## Stack y estructura

Sitio **estático**: no hay generador ni plantillas. El HTML se edita directamente en `dist/`, que es la carpeta que se publica. Lo único que se compila es el CSS de Tailwind.

- **HTML5** escrito a mano.
- **Tailwind CSS 3.4** (`npm run build:css` → `dist/output.css`).
- **Alpine.js 3** (CDN) para el menú móvil y los acordeones de preguntas frecuentes.
- **Fancybox 5** (CDN) para la galería con lightbox.
- **Cloudflare Pages** para el hosting y las URLs sin `.html`.

```
photography-portfolio/
├── dist/                                # raíz de publicación
│   ├── index.html                       # portafolio (galería de 41 fotos)
│   ├── about_me.html                    # sobre Viviana + FAQ
│   ├── servicios.html                   # servicios (bodas, quinceañeras, …)
│   ├── fotografia-quinceaneras-matanzas.html  # landing de quinceañeras
│   ├── fotografia-bodas-matanzas.html         # landing de bodas
│   ├── fotografia-maternidad-matanzas.html    # landing de maternidad
│   ├── fotografia-familiar-matanzas.html      # landing de fotografía familiar
│   ├── retratos-profesionales-matanzas.html   # landing de retratos profesionales
│   ├── contact.html                     # contacto (formulario → WhatsApp)
│   ├── output.css                       # GENERADO por Tailwind, no editar a mano
│   ├── robots.txt
│   ├── sitemap.xml                      # 9 URLs
│   ├── sitemap-images.xml               # imágenes para Google Imágenes
│   ├── googleb65f6f87e1be8597.html      # verificación de Search Console (no borrar)
│   └── assets/                          # 162 archivos, ~21.3 MB
├── src/input.css                        # directivas de Tailwind + estilos base
├── tools/                               # scripts de ayuda (Python)
├── tailwind.config.js
├── package.json
└── README.md
```

### Mantenimiento: cambios globales

El encabezado, el pie y el botón de WhatsApp están **duplicados** en las 9 páginas porque no hay plantillas. Si cambias el teléfono, una red social, el logo o el menú, debes aplicar el cambio en **las 9** (`dist/*.html`). Lo mejor es buscar y reemplazar el fragmento exacto con tu editor.

Archivos que **no** se editan a mano:

- `dist/output.css` → se regenera con `npm run build:css`.
- Cualquier `*-400w.jpg` / `*-800w.jpg` → se regeneran con `tools/add-photo.py`.

---

## Puesta en marcha

Requisitos: Node 18+ (probado con Node 26), Python 3.10+ con Pillow (`python -m pip install Pillow`) y, opcionalmente, Chrome para las revisiones de accesibilidad.

```bash
npm install
npm run build:css          # compila Tailwind a dist/output.css (~21 KB minificado)
```

### Vista previa local

```bash
python -m http.server 8080 --directory dist
# http://localhost:8080/index.html
```

> **Importante:** en local hay que abrir `index.html`, `servicios.html`, etc. Las URLs "bonitas" (`/servicios`) solo funcionan en Cloudflare Pages, que resuelve `/servicios` → `servicios.html`.

---

## Mapa del sitio

| Página | Archivo | URL canónica | `<h1>` | JSON-LD |
| --- | --- | --- | --- | --- |
| Portafolio | `index.html` | `/` | Viviana Sosa Jaén | `Person` + `ProfessionalService` |
| Sobre mí | `about_me.html` | `/about_me` | Sobre Viviana | `AboutPage` + `FAQPage` |
| Servicios | `servicios.html` | `/servicios` | Servicios de Fotografía | `Service` |
| Landing quinceañeras | `fotografia-quinceaneras-matanzas.html` | `/fotografia-quinceaneras-matanzas` | Fotografía de Quinceañeras en Matanzas | `Service` + `FAQPage` + `BreadcrumbList` |
| Landing bodas | `fotografia-bodas-matanzas.html` | `/fotografia-bodas-matanzas` | Fotografía de Bodas en Matanzas | `Service` + `FAQPage` + `BreadcrumbList` |
| Landing maternidad | `fotografia-maternidad-matanzas.html` | `/fotografia-maternidad-matanzas` | Fotografía de Maternidad en Matanzas | `Service` + `FAQPage` + `BreadcrumbList` |
| Landing familiar | `fotografia-familiar-matanzas.html` | `/fotografia-familiar-matanzas` | Fotografía Familiar en Matanzas | `Service` + `FAQPage` + `BreadcrumbList` |
| Landing retratos profesionales | `retratos-profesionales-matanzas.html` | `/retratos-profesionales-matanzas` | Retratos Profesionales en Matanzas | `Service` + `FAQPage` + `BreadcrumbList` |
| Contacto | `contact.html` | `/contact` | Contacto | `ContactPage` |

Enlaces internos siempre con la URL sin extensión (`/servicios`, `/contact`, `/about_me`). Los archivos locales usan rutas relativas (`./assets/...`).

Navegación principal (idéntica en las 9 páginas): **PORTAFOLIO** `/` · **SOBRE MÍ** `/about_me` · **SERVICIOS** `/servicios` · **CONTACTO** `/contact`. En una página hija, su enlace del menú **no** lleva `aria-current="page"` (solo la página exacta lo lleva).

El formulario de contacto no envía correos: un script de `contact.html` toma `nombre`, `asunto` y `mensaje`, arma un texto y abre `wa.me/5352433818` en una pestaña nueva.

---

## Sistema de diseño

### Colores (`tailwind.config.js`)

| Token | Hex | Uso |
| --- | --- | --- |
| `brand-gold` | `#C5A059` | botones, filetes, acentos sobre fondo oscuro |
| `brand-gold-dark` | `#8A6A2F` | texto dorado **sobre fondo claro**, hover de botones |
| `brand-gold-light` | `#E3CFA3` | detalles suaves |
| `brand-black` | `#0A0A0A` | fondo oscuro, texto sobre dorado |
| `brand-white` | `#FAFAF8` | fondo claro, texto sobre negro |

Contraste ya verificado: negro sobre dorado **8.06:1**; blanco sobre `gold-dark` **4.8:1**; `gold-dark` sobre blanco **4.8:1**. No uses `brand-gold` como color de texto sobre blanco (no llega a AA).

### Tipografía

- `font-display` → **Cormorant Garamond** (titulares, `font-light`).
- `font-body` → **Inter** (párrafos, botones, etiquetas).
- Cargadas desde Google Fonts con `preconnect`.

### Modo oscuro

Tailwind en modo `media`: se activa con `prefers-color-scheme: dark`. No hay botón de tema. Todo color debe llevar su variante `dark:`; los textos neutros usan `text-neutral-600 dark:text-neutral-300` y los filetes `border-neutral-200 dark:border-neutral-800`.

### Componentes base

```html
<!-- Etiqueta superior -->
<p class="text-[11px] uppercase tracking-[0.35em] text-brand-gold-dark dark:text-brand-gold">01 — Sección</p>

<!-- Titular -->
<h2 class="mt-4 font-display text-4xl font-light tracking-tight text-balance md:text-5xl">Título</h2>

<!-- Bloque de dos columnas -->
<section class="grid grid-cols-1 gap-8 border-t border-neutral-200 pt-10 dark:border-neutral-800 md:grid-cols-12 md:gap-10 xl:gap-20 md:pt-14">
  <div class="md:col-span-4">…</div>
  <div class="md:col-span-8">…</div>
</section>

<!-- Botón principal -->
<a href="…" class="inline-block bg-brand-gold px-6 py-4 text-center font-body text-[11px] uppercase tracking-[0.28em] text-brand-black transition-colors duration-200 hover:bg-brand-gold-dark hover:text-brand-white focus-visible:ring-2 focus-visible:ring-brand-gold-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-white dark:focus-visible:ring-offset-brand-black">
  Texto del botón <span aria-hidden="true">→</span>
</a>

<!-- Filete dorado -->
<div class="mb-10 h-px w-14 bg-brand-gold"></div>
```

- **Acordeón FAQ (Alpine):** contenedor `x-data="{ openItem: null }"`, botón con `:aria-expanded` y `@click="openItem = openItem === 1 ? null : 1"`, panel con `x-show`, `x-cloak`, `role="region"` y `aria-labelledby`. Las respuestas visibles deben coincidir **palabra por palabra** con el JSON-LD `FAQPage`.
- **Galería masonry:** `columns-1 gap-4 sm:columns-2 lg:columns-3` con cada enlace en `break-inside-avoid`.
- **Lightbox:** solo en `index.html` y en las cinco landings de servicio (quinceañeras, bodas, maternidad, familiar y retratos profesionales): Fancybox se carga en el `<head>` y se enlaza con `Fancybox.bind("[data-fancybox]")` + precarga al pasar el cursor/enfocar).

---

## Imágenes: reglas del proyecto

Todo vive en `dist/assets/`. No hay CDN de imágenes.

### Una foto = tres archivos

| Archivo | Ancho | Peso típico | Para qué |
| --- | --- | --- | --- |
| `nombre.jpg` | hasta 2000 px de lado mayor | 66–518 KB (mediana ~260 KB) | lightbox y pantallas grandes |
| `nombre-400w.jpg` | 400 px | ~20–40 KB | móviles (`srcset` 400w) |
| `nombre-800w.jpg` | 800 px | ~80–130 KB | tablets / columnas (`srcset` 800w) |

Además hay archivos especiales: `Avatar.jpg` (retrato de Viviana), `Logo.svg` (logotipo vectorial, escalado por CSS con `h-10`/`h-16` y `w-auto`), `og-image.jpg`, `og-quinceaneras.jpg`, `og-bodas.jpg`, `og-maternidad.jpg`, `og-familiar.jpg` y `og-profesionales.jpg` (Open Graph 1200×630), `favicon.ico` y los dos `aurea-logo-*.png`.

Los retratos de página (`Avatar.jpg` en *Sobre mí* y `retrato-profesional-viviana-sosa-jaen-fotografa.jpg` en *Contacto*) siguen la misma regla y usan `sizes` ajustado a su columna real, no al de la galería.

> **Caso especial:** si el original ya mide 800 px de ancho o menos, la variante `-800w` no aporta nada (recomprimirla suele pesar **más** que el original). En ese caso el candidato `800w` del `srcset` es el propio original y `tools/add-photo.py` omite la variante avisando por consola.

### Nombres de archivo

- **kebab-case**, todo en minúsculas, sin acentos, sin `ñ`, sin espacios, sin guiones bajos.
- Descriptivos, con el patrón `tipo-sujeto-prenda/detalle-contexto.jpg`:
  - `boda-playa-abrazo-romantico-novios-cielo-azul.jpg`
  - `retrato-quinceanera-vestido-lila-corona-estudio.jpg`
  - `fotografia-quinceanera-tematica-alicia-pais-maravillas.jpg`
  - `detalle-manos-sosteniendo-camara-fotografica-nikon.jpg`
- **Nunca** `foto-1.jpg`, `IMG_1234.JPG` ni nombres genéricos: los antiguos `foto-*.jpg`/`foto-*.webp` se eliminaron por completo. El nombre es parte del SEO de imagen.

### Texto alternativo (`alt`)

- Una sola frase descriptiva en español, entre 40 y 220 caracteres, terminada en punto.
- Describe **sujeto + ropa/detalle + escenario**: "Retrato de una quinceañera con vestido lila brillante y corona de diamantes, posando con las manos cerca del rostro en un estudio con fondo floral."
- Nada de "Foto de…", "Imagen de…" ni listas de palabras clave.
- **El mismo `alt`** se repite en `<image:title>` del sitemap y, si la foto aparece en dos páginas, se usa idéntico en ambas.

### Bloque de galería (plantilla oficial)

```html
<a href="./assets/NOMBRE.jpg" data-fancybox="gallery"
  class="mb-4 block break-inside-avoid overflow-hidden">
  <img src="./assets/NOMBRE.jpg"
    srcset="./assets/NOMBRE-400w.jpg 400w, ./assets/NOMBRE-800w.jpg 800w, ./assets/NOMBRE.jpg 1333w"
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" alt="ALT DESCRIPTIVO" width="1333" height="2000"
    loading="lazy" decoding="async"
    class="block w-full transition duration-200 ease-out hover:scale-[1.03] motion-reduce:transform-none" />
</a>
```

Reglas que no se negocian:

- `srcset` en orden **400w → 800w → original**, con el ancho real de cada archivo en el descriptor.
- `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"` tal cual (3 columnas máximo).
- `width` y `height` reales del **original** (evitan el salto de layout).
- `loading="lazy"` y `decoding="async"`.
- `data-fancybox="gallery"` en el `<a>`: así entra al lightbox y a la precarga.
- La clase de zoom ya incluye `motion-reduce:transform-none`.

### Marca de agua y protección de galerías

Las fotos de las galerías llevan una marca discreta **«© Viviana Sosa Jaén»** en la esquina inferior derecha, al **30 % de opacidad**. El color se adapta a la luminancia de la zona (texto claro sobre fondos oscuros y oscuro sobre fondos claros) para no perder legibilidad.

```bash
python tools/watermark.py --backup                              # 49 fotos únicas / 147 archivos
python tools/watermark.py --force                               # vuelve a marcar aunque ya lo esté
python tools/watermark.py --out-dir C:\temp\preview --limit 1   # prueba sin sobrescribir
npm run build:css
```

- Detecta automáticamente las fotos de las seis páginas con `data-fancybox="gallery"`.
- No toca logotipos, avatar, Open Graph ni favicons.
- Guarda JPEG calidad 85, progresivo y optimizado; `--backup` copia los originales a una carpeta temporal.
- Evita remarcar dos veces: guarda un comentario JPEG `watermark-v1`. Usa `--force` para repetir.

El bloqueo de clic derecho y arrastre (`contextmenu` / `dragstart`) es solo una **disuasión**: no impide capturas de pantalla ni el acceso directo al archivo. La protección real es la marca de agua. El script no intercepta eventos de teclado y los `alt` permanecen intactos para SEO e indexación en Google Imágenes. La regla `a[data-fancybox="gallery"] img { -webkit-user-drag: none; user-select: none; }` vive en `src/input.css` y se compila en `dist/output.css`.

Dentro del visor, Fancybox 5 añade su propia capa `.fancybox-protected` con `Images.protected: true`, que bloquea el clic derecho sobre la foto ampliada. El botón de descarga se oculta con CSS (`.fancybox__toolbar__button--download, [data-fancybox-download]`) y no se muestra por defecto en la barra de herramientas. La navegación por teclado (flechas, Escape y retorno del foco a la miniatura) sigue funcionando con normalidad.

---

## Cómo agregar una foto nueva

Proceso completo, de principio a fin. Tiempo estimado: 5–10 minutos.

### 1. Prepara el archivo original

- JPEG en **sRGB** y con la orientación correcta (el script corrige el EXIF, pero conviene revisarla).
- Lado mayor **≤ 2000 px**; el script reduce si hace falta.
- Que la foto esté enfocada, sin dominantes raras y exportada desde tu editor (Lightroom, Capture One…) a calidad alta.

### 2. Elige el nombre descriptivo

Piensa en cómo la buscaría alguien en Google Imágenes:

```
retrato-quinceanera-vestido-verde-corona-jardin
boda-ceremonia-anillos-detalle-manos
fotografia-familia-padre-hija-abrazo-exterior
```

Sin extensión, sin acentos, sin `ñ`, sin mayúsculas y sin espacios.

### 3. Genera los tres archivos y los snippets

```bash
python tools/add-photo.py "C:\fotos\sesion\DSC_0421.JPG" --slug retrato-quinceanera-vestido-verde-corona-jardin --alt "Retrato de una quinceañera con vestido verde esmeralda y corona dorada, de pie en un jardín con luz de tarde."
```

Qué hace el script:

1. Corrige la orientación EXIF y aplana la transparencia sobre `#FAFAF8`.
2. Redimensiona el original a 2000 px de lado mayor y lo guarda como JPEG progresivo optimizado (calidad 85).
3. Crea `-400w.jpg` y `-800w.jpg` (calidad ≤ 82).
4. Valida el `slug` (kebab-case) y el `alt` (40–220 caracteres, punto final).
5. Imprime el bloque **HTML** y el bloque **XML** listos para pegar, con el ancho/alto reales.

Salida esperada:

```
Archivos escritos en …\dist\assets
  retrato-quinceanera-vestido-verde-corona-jardin.jpg          337.3 KB
  retrato-quinceanera-vestido-verde-corona-jardin-400w.jpg      31.8 KB
  retrato-quinceanera-vestido-verde-corona-jardin-800w.jpg     114.7 KB

Dimensiones: 1333x2000  |  variantes: 400w, 800w
```

> Si solo quieres ver los snippets sin escribir nada, añade `--dry-run`.
> Para otra carpeta de salida, `--out-dir`. Para otro peso, `--quality` y `--max`.

### 4. Pega el bloque en la galería de `dist/index.html`

Busca `<div class="columns-1 gap-4 sm:columns-2 lg:columns-3">` dentro de la sección **Trabajo Seleccionado** y pega el bloque **junto a las fotos de su mismo tema** (bodas con bodas, quinceañeras con quinceañeras, detalles con detalles…). Respeta la indentación de 8 espacios del ejemplo.

### 5. Actualiza el contador

En la cabecera de la galería:

```html
<p class="font-body text-[11px] uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
  41 Fotografías   <!-- → 42 Fotografías -->
</p>
```

`tools/check-site.py` compara este número con la cantidad real de fotos y falla si no coinciden.

### 6. Registra la foto en `dist/sitemap-images.xml`

Dentro del bloque `<url>` de la portada (`https://vivianasosajaen.pages.dev/`), añade al final, antes de `</url>`:

```xml
    <image:image>
      <image:loc>https://vivianasosajaen.pages.dev/assets/retrato-quinceanera-vestido-verde-corona-jardin.jpg</image:loc>
      <image:title>Retrato de una quinceañera con vestido verde esmeralda y corona dorada, de pie en un jardín con luz de tarde.</image:title>
    </image:image>
```

El `image:title` es el **mismo** texto del `alt` (escapa `&`, `<`, `>` si aparecen).

### 7. ¿La foto también va en una landing temática?

Solo si aporta a esa página: quinceañeras, bodas, maternidad, familiar o retratos profesionales. Las galerías tienen **quinceañeras 9, bodas 6, maternidad 5, familiar 5 y retratos profesionales 5 fotos**. Lo normal es **reemplazar** una existente:

1. Usa el mismo `slug` de la foto que sale (así no hay que tocar el HTML: sobrescribe los tres archivos).
2. Si el nombre cambia, reemplaza el bloque `<a>` completo en la landing correspondiente (`dist/fotografia-quinceaneras-matanzas.html`, `dist/fotografia-bodas-matanzas.html`, `dist/fotografia-maternidad-matanzas.html`, `dist/fotografia-familiar-matanzas.html` o `dist/retratos-profesionales-matanzas.html`).
3. Mantén el `alt` idéntico al de `index.html` y al de `sitemap-images.xml`.
4. Si el número cambia, actualiza el contador ("9 Fotografías", "6 Fotografías", "5 Fotografías").

### 8. ¿Cambia la imagen Open Graph?

Solo si la foto nueva pasa a ser una de las tres del tríptico de portada. En ese caso:

```bash
python tools/make-og-image.py --out dist/assets/og-image.jpg foto1.jpg foto2.jpg foto3.jpg
```

Y luego actualiza `og:image:alt` y `twitter:image:alt` en **las 4 páginas** que usan `og-image.jpg` (`index`, `about_me`, `servicios`, `contact`). Cada landing temática usa el suyo: `og-quinceaneras.jpg`, `og-bodas.jpg`, `og-maternidad.jpg`, `og-familiar.jpg` u `og-profesionales.jpg`.

### 9. Compila el CSS (solo si añadiste clases nuevas)

Si pegaste el bloque tal cual, **no hace falta**. Si usaste utilidades de Tailwind que no aparecen en ninguna página, ejecuta:

```bash
npm run build:css
```

### 10. Valida

```bash
python tools/check-site.py
```

Debe terminar con `Todo correcto`. Comprueba además en el navegador:

- La foto aparece, no se deforma y el zoom al pasar el cursor funciona.
- Al hacer clic abre Fancybox y se puede navegar con las flechas por **todas** las fotos.
- En móvil (DevTools, 390 px) no hay scroll horizontal.
- La foto pesa lo esperado en la pestaña Network (`-400w` o `-800w` según el ancho).

### 11. Publica

```bash
git add dist/index.html dist/assets dist/sitemap-images.xml
git commit -m "galería: agrega retrato de quinceañera con vestido verde"
git push
```

Cloudflare Pages publica `dist/` automáticamente. Si tocaste contenido, actualiza `<lastmod>` en `dist/sitemap.xml` (formato `YYYY-MM-DD`).

### Checklist rápido

- [ ] Nombre descriptivo en kebab-case, sin acentos ni espacios.
- [ ] Tres archivos en `dist/assets/` (original + 400w + 800w).
- [ ] Bloque `<a><img>` con `srcset`, `sizes`, `alt`, `width`, `height`, `loading`, `decoding`.
- [ ] `data-fancybox="gallery"` presente.
- [ ] Contador "N Fotografías" actualizado.
- [ ] Entrada `<image:image>` en `sitemap-images.xml` con el mismo `alt`.
- [ ] `python tools/check-site.py` sin errores.
- [ ] Lightbox y móvil revisados.

### Errores comunes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| 404 en la foto | Nombre con mayúsculas, acento o espacio | Renombrar y volver a enlazar |
| La foto se ve borrosa | Falta la variante 800w o el `srcset` tiene anchos falsos | Regenerar con `tools/add-photo.py` |
| Salto de layout al cargar | `width`/`height` no coinciden con el original | Usar los valores que imprime el script |
| No abre el lightbox | Falta `data-fancybox="gallery"` o la página no carga Fancybox | Revisar el atributo / el `<head>` |
| El CSS nuevo no se aplica | No se compiló Tailwind | `npm run build:css` |
| `check-site.py` falla por el contador | Se agregó la foto pero no se subió el número | Actualizar "N Fotografías" |
| La imagen se estira o se recorta | `width`/`height` no coinciden con el original | Usar los valores que imprime el script |

---

## Reemplazar o eliminar una foto

**Reemplazar (recomendado, sin tocar HTML):** sobrescribe los tres archivos con el mismo nombre.

```bash
python tools/add-photo.py "C:\fotos\nueva.jpg" --slug mismo-nombre-de-antes --alt "El mismo texto alternativo descriptivo que tenía la foto anterior."
```

Si el `alt` cambia, actualízalo también en `index.html` (o en la landing) y en `sitemap-images.xml`.

**Eliminar:** borra los tres archivos, quita el bloque `<a>…</a>` completo, baja el contador, elimina el `<image:image>` del sitemap y ejecuta `python tools/check-site.py`.

---

## Crear una página nueva tipo landing

El sitio usa una arquitectura de silo: **portada → servicios → landing temática**, con enlaces internos en ambos sentidos. Ya existen cinco landings (quinceañeras, bodas, maternidad, familiar y retratos profesionales). Para una nueva (por ejemplo, retratos editoriales):

1. Copia `dist/servicios.html` como base: conserva `<head>` (fuentes, Alpine, Fancybox si habrá galería), encabezado, menú y pie.
2. En el menú, el enlace de la sección padre (`SERVICIOS`) apunta a `/servicios` y **no** lleva `aria-current`.
3. Ajusta `<title>` (30–65 caracteres), `meta description` (70–160), `canonical`, `og:*` y `twitter:*` con la URL nueva. Si tiene galería propia, genera un `og-*.jpg` con `tools/make-og-image.py`.
4. Un solo `<h1>` con el texto exacto del servicio.
5. Añade JSON-LD: `Service` (con `areaServed`), `BreadcrumbList` y, si hay preguntas frecuentes visibles, `FAQPage` con las respuestas idénticas.
6. Migas de pan visibles (`Inicio / Servicios / …`) y enlaces de vuelta a `/servicios` y `/contact`.
7. Galería: idealmente 5 fotos con variantes `-400w` / `-800w`, `srcset`, `sizes`, `alt` y `data-fancybox="gallery"` (requiere Fancybox en el `<head>` y el script de `Fancybox.bind` antes de `</body>`).
8. CTA final a WhatsApp (`wa.me/5352433818?text=…`) con mensaje precargado y urlencoded, `target="_blank"`, `rel="noopener noreferrer"` y la nota `sr-only` de pestaña nueva.
9. Añade la URL a `dist/sitemap.xml` (con `<lastmod>`, `changefreq` y `priority` 0.9) y las imágenes a `dist/sitemap-images.xml`.
10. Enlázala desde `/servicios` con el enlace inline «Ver galería completa →» bajo el botón de WhatsApp de su sección (patrón ya usado para quinceañeras, bodas, maternidad y retratos editoriales).
11. Ejecuta `npm run build:css`, `python tools/check-site.py` y una revisión de accesibilidad con axe (0 violaciones en claro y oscuro).

---

## Regenerar la imagen Open Graph

`og-image.jpg` es el tríptico 1200×630 de la portada y de las páginas internas; cada landing temática tiene el suyo: `og-quinceaneras.jpg`, `og-bodas.jpg`, `og-maternidad.jpg`, `og-familiar.jpg` y `og-profesionales.jpg`.

```bash
python tools/make-og-image.py --out dist/assets/og-image.jpg foto1.jpg foto2.jpg foto3.jpg
```

Composición: lienzo `#0A0A0A` de 1200×630, tres recortes de 380×570, 15 px de separación y 30 px de margen superior, recorte centrado al 50 %/30 %. Después actualiza `og:image:alt` y `twitter:image:alt`.

---

## SEO y datos estructurados

- **URLs** sin extensión, en minúsculas y con guiones. El dominio canónico es `https://vivianasosajaen.pages.dev`.
- **Títulos** de 30–65 caracteres con el patrón `Tema | Viviana Sosa Jaén` o `Tema | Fotógrafa en Matanzas, Cuba`.
- **Descripciones** de 70–160 caracteres (las actuales van de 130 a 152).
- **Open Graph + Twitter** `summary_large_image` con imagen 1200×630 y `alt` descriptivo.
- **Un solo `<h1>` por página**; jerarquía `h1 → h2 → h3` sin saltos.
- **JSON-LD** por página según la tabla de [Mapa del sitio](#mapa-del-sitio). El `FAQPage` debe reflejar exactamente el texto visible del acordeón.
- **Sitemaps:** `sitemap.xml` (9 URLs, `lastmod` en `YYYY-MM-DD`) y `sitemap-images.xml` (73 imágenes con `image:title`). `robots.txt` declara ambos.
- **`googleb65f6f87e1be8597.html`** verifica el dominio en Search Console: no borrar.
- Enlaces internos con texto descriptivo ("Ver galería completa"), sin "clic aquí".

---

## Accesibilidad

El listón actual: **0 violaciones de axe-core** en claro y oscuro, en las 9 páginas.

- Enlace **"Saltar al contenido"** (`#contenido`) y `<main tabindex="-1">`.
- Foco visible: `a:focus-visible` con contorno `#8A6A2F`; botones con `focus-visible:ring-2`.
- Iconos decorativos con `aria-hidden="true"`; iconos sociales con `<span class="sr-only">`.
- Enlaces externos con `target="_blank"`, `rel="noopener noreferrer"` y la nota `sr-only` "(se abre en una nueva pestaña)".
- Acordeones con `aria-expanded`, `aria-controls`, `role="region"` y `aria-labelledby`; Escape cierra.
- `alt` en todas las imágenes y `width`/`height` en las de galería.
- Movimiento reducido: `motion-reduce:transform-none`, `motion-reduce:transition-none` y `prefers-reduced-motion` para las view transitions.
- Áreas táctiles de 44–56 px (`min-h-[52px]`/`min-h-[56px]` o `py-4`/`py-5`).

---

## Scripts y validación

Requieren Python 3 con Pillow (`python -m pip install Pillow`).

| Script | Qué hace |
| --- | --- |
| `tools/add-photo.py` | Optimiza una foto, crea `-400w`/`-800w` e imprime los snippets HTML y XML. |
| `tools/make-og-image.py` | Genera la imagen Open Graph 1200×630 (tríptico). |
| `tools/watermark.py` | Añade la marca de agua al 30 % a las fotos de galería y sus variantes; detecta las páginas y permite copia de seguridad. |
| `tools/check-site.py` | Revisa assets, ids duplicados, `alt`, `width/height`, JSON-LD, `h1`, title/description, canonical, contador de la galería, variantes y sitemaps. |

```bash
python tools/check-site.py
python tools/add-photo.py "C:\fotos\foto.jpg" --slug nombre-descriptivo --alt "Texto alternativo descriptivo." --dry-run
npm run build:css
```

Validaciones manuales recomendadas antes de publicar:

- Abrir las 9 páginas en claro y oscuro, en escritorio (1280 px) y móvil (390 px).
- Revisar el menú móvil, los acordeones y el lightbox.
- Pasar axe DevTools o Lighthouse (accesibilidad y SEO ≥ 95).

---

## Despliegue

- **Cloudflare Pages** sirve `dist/` como raíz. Build command: `npm run build:css`; output: `dist`.
- URLs sin `.html` mediante las rewrites de Pages. En local, usar `archivo.html`.
- `dist/output.css` se versiona en el repo para que el sitio funcione aunque no se ejecute el build.
- Tras cambios de contenido: actualizar `lastmod` en `sitemap.xml` y volver a validar con `tools/check-site.py`.

---

## Licencia y créditos

Este proyecto es una obra derivada de [Photography Portfolio](https://github.com/JoaoFranco03/photography-portfolio), creado originalmente por João Franco.

De acuerdo con los términos de la licencia **GNU General Public License v3.0 (GPL-3.0)** bajo la cual se distribuye el proyecto original, esta versión modificada también se distribuye bajo la misma licencia. Puedes consultar el texto completo en el archivo `LICENSE`.

El diseño y la personalización para Viviana Sosa Jaén fueron realizados por Vangelys Hernandez Jaen.
