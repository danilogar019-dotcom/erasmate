// Preferencias de cada usuario (Perfil > Mis preferencias).
// Se guardan en localStorage con el id del usuario en la clave, así:
// - cada usuario tiene las suyas (si en el mismo PC entra otro, ve las suyas)
// - no se pierden al cerrar el navegador ni cuando caduca la sesión.
export const preferenciasPorDefecto = { ciudad: '', categoria: '', tamanoTexto: 'normal' };

function clave(idUsuario) {
  return `preferencias_${idUsuario}`;
}

export function obtenerPreferencias(idUsuario) {
  if (!idUsuario) return preferenciasPorDefecto;
  try {
    const datos = localStorage.getItem(clave(idUsuario));
    return datos ? { ...preferenciasPorDefecto, ...JSON.parse(datos) } : preferenciasPorDefecto;
  } catch {
    return preferenciasPorDefecto; // localStorage bloqueado o datos corruptos
  }
}

export function guardarPreferencias(idUsuario, preferencias) {
  localStorage.setItem(clave(idUsuario), JSON.stringify(preferencias));
}

// El tamaño de letra se aplica a toda la web con un atributo en <html>
// (los tamaños están en rem, así que todo crece a la vez)
export function aplicarTamanoTexto(tamano) {
  document.documentElement.setAttribute('data-tamano-texto', tamano || 'normal');
}
