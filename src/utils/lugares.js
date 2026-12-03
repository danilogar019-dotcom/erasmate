// Funciones que comparten la lista de Lugares y el Detalle de un lugar

export const iconosCategoria = {
  Playas: '🏖️',
  Transporte: '🚌',
  Trámites: '📄',
  Ocio: '🎉',
  Restaurantes: '🍽️',
};

export function formatearPrecio(precio) {
  if (precio === null || precio === undefined) return 'Precio no disponible';
  if (precio === 0) return 'Gratis';
  return `${precio.toLocaleString('es-ES', { minimumFractionDigits: 2 })} € aprox.`;
}

// Convierte el nombre del lugar en un nombre de archivo:
// "Playa de Las Canteras" -> "playa-de-las-canteras"
export function nombreArchivo(nombre) {
  return nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita tildes
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// La foto de cada lugar depende de su nombre (el dato que viene del backend).
// Hay dos tamaños en WebP: 400 px (tarjetas) y 800 px (detalle y pantallas grandes)
export function rutasImagen(nombre) {
  const base = `/img/lugares/${nombreArchivo(nombre)}`;
  return { pequena: `${base}-400.webp`, grande: `${base}-800.webp` };
}
