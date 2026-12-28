# Estudio Jurídico Pástor & Asociados

Sitio estático de una sola página para [estudiopastor.com](https://estudiopastor.com), el estudio jurídico de Guayaquil con trayectoria desde 1900.

Esta es la cuarta versión para revisión. No está publicada.

## Requisitos

- Node.js 22 o superior
- npm

## Desarrollo local

```bash
npm install
npm run dev
```

Abra la dirección que indique la terminal, normalmente `http://localhost:4321`.

Para revisar la versión de producción:

```bash
npm run build
npm run preview
```

## Cómo editar el contenido

Todo el texto público, el menú, el contacto y las rutas de imagen están en un solo archivo:

`src/data/contenido.js`

El orden de la página es: portada, presentación breve del estudio, áreas de práctica, historia, perfil de Rafael Pástor López, contacto y pie. El menú sigue ese mismo orden.

Ahí puede cambiar, por ejemplo:

- el título y los accesos de la portada
- la presentación de El Estudio
- las áreas de práctica y sus servicios
- la línea de tiempo de la historia
- el perfil y los títulos de Rafael Pástor López
- la dirección, los teléfonos y el correo
- si se muestran los retratos (`imagenes.mostrarRetratos`)

Después de editar, vuelva a construir el sitio con `npm run build`.

### Imágenes

Las imágenes públicas están en `public/images/`:

| Archivo | Uso |
|---|---|
| `logo-pastor-y-asociados.png` | Logotipo blanco. Úselo sobre fondos oscuros o burdeos. |
| `portada-equilibrio.jpg` | Imagen provisional de portada. El borde izquierdo de la base de piedra está suavizado para fundirse con el fondo. Reemplácela conservando el mismo nombre, o cambie la ruta en `contenido.js`. |
| `retrato-rafael-pastor-larrea.jpg` | Retrato del fundador. Se muestra a su tamaño original, 126 × 170. |
| `retrato-rafael-pastor-lopez.jpg` | Retrato de Rafael Pástor López. El archivo mide 331 × 516. En escritorio se muestra a 294 px de ancho, por debajo de ese tamaño original; en móvil se reduce para no ocupar demasiado espacio. |

No hace falta tocar el diseño para cambiar la portada: sustituya el archivo o actualice `imagenes.portada.src`.

### Tipografía

- Títulos: DM Serif Display, en su peso real 400. Esta familia no tiene negrita.
- Texto: DM Sans, con pesos 400, 500, 600 y 700.
- Interlineado del cuerpo: 1,7
- Interlineado de los títulos grandes: 1,08 a 1,14
- Los párrafos de texto corrido van justificados en escritorio y en celular. No se cortan palabras con guion. El ancho de los bloques y un ajuste breve del espaciado evitan los grandes huecos entre palabras.

Las fuentes están incluidas en el proyecto, así que el sitio no depende de Google Fonts al publicarse.

## Contacto mostrado en esta versión

Para esta revisión se usan los últimos datos publicados del sitio anterior. **Ninguno está confirmado como actual:**

- Dirección: Chimborazo 111 y 9 de Octubre, Edificio «El Morro», Piso 1, Of. 6, Guayaquil
- Teléfonos: 2326061 y 2326355
- Correo: rafaelpastor@estudiopastor.com

Siguen pendientes de confirmar, entre otros:

1. Dirección actual de la oficina
2. Teléfonos actuales, y si se publica un fax o un WhatsApp
3. Correo actual, y si el dominio y el buzón siguen activos
4. Cargo que debe mostrarse para Rafael Pástor López
5. Si las cinco áreas y sus servicios siguen vigentes
6. Si se muestra el registro profesional
7. Si se usan los retratos, y si hay versiones de mejor calidad
8. Portada definitiva

Cuando un dato cambie, edítelo en `src/data/contenido.js`. El contacto usa enlaces `mailto:`; no hay formulario ni servidor.

## Publicar en GitHub Pages

El sitio es estático: no necesita servidor, base de datos ni renderizado en el servidor.

1. Suba este repositorio a GitHub.
2. En el repositorio, abra **Settings → Pages**.
3. En **Source**, elija **GitHub Actions**.
4. El flujo `.github/workflows/pages.yml` construye y publica el sitio al hacer push a `main`.

Este repositorio de trabajo no publica nada por sí solo. La publicación ocurre solo cuando el flujo se ejecuta en GitHub y Pages está activado.

### Raíz o subruta

GitHub Pages puede servir el sitio de dos maneras. Las rutas de imágenes y recursos se ajustan con `BASE_PATH`.

| Dónde se verá el sitio | Valor de `BASE_PATH` |
|---|---|
| Dominio propio, por ejemplo `https://estudiopastor.com` | `/` |
| Sitio de usuario, por ejemplo `https://usuario.github.io` | `/` |
| Sitio de proyecto, por ejemplo `https://usuario.github.io/nombre-del-repo/` | `/nombre-del-repo/` |

Hay dos formas sencillas de configurarlo:

1. **En GitHub.** Cree una variable de repositorio llamada `BASE_PATH`.
   - Déjela sin crear mientras el sitio use la URL de proyecto: el flujo tomará automáticamente `/nombre-del-repo/`.
   - Cuando active el dominio propio, cree `BASE_PATH` con el valor `/`.
2. **En local o en otro alojamiento.** Edite el valor por defecto en `site.config.mjs`, o construya así:

```bash
BASE_PATH=/nombre-del-repo/ npm run build
```

Para probar la subruta en local, construya con `BASE_PATH=/estudio-pastor/` y sirva la carpeta `dist` bajo ese mismo prefijo. Para la revisión habitual en la raíz del dominio, basta con `npm run build` y `npm run preview`.

También puede definir `SITE_URL` si la dirección pública final no es `https://estudiopastor.com`.

## Qué no incluye esta versión

- Formulario de contacto
- Zona de clientes
- Novedades, análisis, clientes, corresponsales o enlaces de interés
- Número de registro profesional
- Dirección antigua de Avenida Quito y el fax

Esos datos o secciones pueden añadirse más adelante si se confirman.
