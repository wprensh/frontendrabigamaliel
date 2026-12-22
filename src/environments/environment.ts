/**
 * Configuración de producción (GitHub Pages con dominio propio: https://rabigamaliel.org).
 * GitHub Pages solo sirve archivos estáticos y no reenvía /api, así que se usa la URL completa de la API
 * en Render. La API acepta peticiones de https://rabigamaliel.org y https://wprensh.github.io (Cors__OrigenesPermitidos en render.yaml).
 * Si el sitio se publica en Vercel, también funciona con esta URL siempre que su dominio se agregue al CORS
 * de la API; o se puede volver a '/api' para usar el reenvío de vercel.json.
 */
export const environment = {
  production: true,
  apiBaseUrl: 'https://rabigamaliel-api.onrender.com/api',
};
