// Ayuda generada con HelpNDoc (formato HTML) y copiada en public/ayuda/.
// Cada tema de la ayuda tiene su "Help ID", que es el nombre de su archivo .html
export const RUTA_AYUDA = '/ayuda/index.html';

// Ayuda sensible al contexto: con F1 se abre el tema de la página en la que estás
const temasPorPagina = [
  { ruta: /^\/$/, tema: 'Introduccion' },
  { ruta: /^\/lugares\/[^/]+$/, tema: 'DetalleLugar' },
  { ruta: /^\/lugares$/, tema: 'Lugares' },
  { ruta: /^\/(login|registro)$/, tema: 'RegistroLogin' },
  { ruta: /^\/perfil$/, tema: 'Perfil' },
];

export function rutaAyuda(pathname) {
  const encontrado = temasPorPagina.find((t) => t.ruta.test(pathname));
  return encontrado ? `/ayuda/${encontrado.tema}.html` : RUTA_AYUDA;
}

// Abre la ayuda en una pestaña nueva (así no se pierde lo que estabas haciendo)
export function abrirAyuda(pathname = '/') {
  window.open(rutaAyuda(pathname), '_blank', 'noopener');
}
