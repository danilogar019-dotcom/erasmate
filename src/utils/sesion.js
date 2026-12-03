// La sesión se guarda en sessionStorage: se borra al cerrar el navegador.
// Guardamos el usuario (sin contraseña) y el token JWT que devuelve el login.
const CLAVE_SESION = 'usuario';

export function guardarSesion(usuario, token) {
  sessionStorage.setItem(CLAVE_SESION, JSON.stringify({ ...usuario, token }));
}

// El token tiene 3 partes separadas por puntos. La del medio (payload) lleva
// la fecha de caducidad "exp" en segundos. La leemos para saber cuándo caduca.
export function caducidadToken(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.exp * 1000; // a milisegundos
  } catch {
    return 0;
  }
}

// Devuelve la sesión solo si el token sigue siendo válido
export function obtenerSesion() {
  const datos = sessionStorage.getItem(CLAVE_SESION);
  if (!datos) return null;
  const sesion = JSON.parse(datos);
  if (!sesion.token || Date.now() >= caducidadToken(sesion.token)) {
    cerrarSesion();
    return null;
  }
  return sesion;
}

export function cerrarSesion() {
  sessionStorage.removeItem(CLAVE_SESION);
}
