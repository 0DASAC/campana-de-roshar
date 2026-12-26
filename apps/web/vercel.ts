// Vercel evalúa este archivo; Vite sigue usando vite.config.ts en desarrollo.
const apiOrigin = process.env.API_ORIGIN;
if (!apiOrigin) {
  throw new Error('Configura API_ORIGIN en el proyecto web de Vercel con el origen HTTPS de la API.');
}

const apiUrl = new URL(apiOrigin);
if (
  apiUrl.protocol !== 'https:' ||
  apiUrl.username || apiUrl.password ||
  apiUrl.pathname !== '/' || apiUrl.search || apiUrl.hash
) {
  throw new Error('API_ORIGIN debe ser un origen HTTPS sin credenciales, ruta, query ni fragmento.');
}

// El importador puede leer una regla incompleta si el destino dinámico figura en el objeto literal.
const reescrituras = [
  { source: '/api/:path*', destination: `${apiUrl.origin}/api/:path*` },
  { source: '/enciclopedia/hoja-de-personaje', destination: '/index.html' },
  { source: '/enciclopedia/ordenes-radiantes/:path*', destination: '/index.html' },
  { source: '/enciclopedia/caminos/:path*', destination: '/index.html' },
  { source: '/enciclopedia/estados', destination: '/index.html' },
  { source: '/enciclopedia/complicaciones-y-oportunidades', destination: '/index.html' },
  { source: '/enciclopedia/objetos', destination: '/index.html' },
  { source: '/objetos', destination: '/index.html' },
  { source: '/registro', destination: '/index.html' },
  { source: '/iniciar-sesion', destination: '/index.html' },
  { source: '/mi-cuenta', destination: '/index.html' },
  { source: '/personajes/:path*', destination: '/index.html' },
];

export const config = {
  framework: 'vite',
  installCommand: 'pnpm install --frozen-lockfile',
  buildCommand: 'pnpm run build',
  outputDirectory: 'dist',
  rewrites: reescrituras,
};
