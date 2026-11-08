// La sesión se guarda en sessionStorage: se borra al cerrar el navegador.
// Guardamos el usuario que devuelve la API tras el login (sin contraseña).
const CLAVE_SESION = 'usuario';

export function guardarSesion(usuario) {
  sessionStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
}

export function obtenerSesion() {
  const datos = sessionStorage.getItem(CLAVE_SESION);
  return datos ? JSON.parse(datos) : null;
}

export function cerrarSesion() {
  sessionStorage.removeItem(CLAVE_SESION);
}