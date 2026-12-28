/**
 * Configuración de publicación.
 *
 * BASE_PATH
 *   '/'                     dominio propio (estudiopastor.com) o sitio de usuario
 *   '/nombre-del-repo/'     sitio de proyecto en GitHub Pages
 *
 * Puede definirse aquí o con la variable de entorno BASE_PATH al construir.
 * SITE_URL es la URL pública final; se usa en la etiqueta canónica.
 */

function normalizeBase(value) {
  if (!value || value === '/') return '/';
  const withLeading = value.startsWith('/') ? value : `/${value}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export const siteConfig = {
  url: process.env.SITE_URL || 'https://estudiopastor.com',
  base: normalizeBase(process.env.BASE_PATH || '/'),
};
