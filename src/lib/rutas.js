/** Prefija una ruta pública con la base de Astro (raíz o subruta de GitHub Pages). */
export function conBase(ruta) {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${String(ruta).replace(/^\//, '')}`;
}
