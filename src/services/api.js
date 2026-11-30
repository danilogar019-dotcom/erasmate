import { obtenerSesion, cerrarSesion } from '../utils/sesion';

// Dirección de la API de Spring Boot (proyecto erasmate-backend)
const API_URL = 'http://localhost:8081/api';

// Función base: hace la petición y gestiona los errores de la API
async function peticion(ruta, opciones = {}) {
  // Si hay sesión, mandamos el token JWT en la cabecera Authorization
  const sesion = obtenerSesion();
  const cabeceras = { 'Content-Type': 'application/json' };
  if (sesion?.token) cabeceras.Authorization = `Bearer ${sesion.token}`;

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, { ...opciones, headers: cabeceras });
  } catch {
    // fetch falla si el servidor está apagado o no hay conexión
    throw new Error('No se ha podido conectar con el servidor. Inténtalo más tarde.');
  }

  // 401 con sesión iniciada = el token ha caducado o no es válido:
  // se cierra la sesión y se avisa a ControlSesion para que lleve al login
  if (respuesta.status === 401 && sesion?.token) {
    cerrarSesion();
    window.dispatchEvent(new Event('sesion-caducada'));
  }

  if (!respuesta.ok) {
    // La API devuelve los errores como { "error": "mensaje" }
    let mensaje = 'Ha ocurrido un error. Inténtalo de nuevo.';
    try {
      const datos = await respuesta.json();
      if (datos.error) mensaje = datos.error;
    } catch {
      // La respuesta no tenía cuerpo JSON
    }
    const error = new Error(mensaje);
    error.estado = respuesta.status; // 400, 401, 404... para poder distinguirlos
    throw error;
  }

  // 204 No Content: no hay cuerpo que leer
  if (respuesta.status === 204) return null;
  return respuesta.json();
}

// ---------- Ciudades y categorías ----------
export function obtenerCiudades() {
  return peticion('/ciudades');
}

export function obtenerCategorias() {
  return peticion('/categorias');
}

// ---------- Lugares (con filtros opcionales) ----------
// Solo se añaden a la URL los filtros que tienen valor, por ejemplo:
// /lugares?ciudad=3&texto=playa&precioMax=20
export function obtenerLugares({ ciudad, categoria, texto, precioMax } = {}) {
  const parametros = new URLSearchParams();
  if (ciudad) parametros.append('ciudad', ciudad);
  if (categoria) parametros.append('categoria', categoria);
  if (texto) parametros.append('texto', texto.trim());
  if (precioMax !== '' && precioMax !== undefined && precioMax !== null) parametros.append('precioMax', precioMax);
  const consulta = parametros.toString();
  return peticion(`/lugares${consulta ? `?${consulta}` : ''}`);
}

// Un lugar concreto, para la página de detalle
export function obtenerLugar(idLugar) {
  return peticion(`/lugares/${idLugar}`);
}

// ---------- Usuarios ----------
export function registrarUsuario({ nombre, email, password }) {
  return peticion('/usuarios', {
    method: 'POST',
    body: JSON.stringify({ nombre, email, password }),
  });
}

export function iniciarSesion({ email, password }) {
  return peticion('/usuarios/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

// ---------- Favoritos ----------
export function obtenerFavoritos(idUsuario) {
  return peticion(`/usuarios/${idUsuario}/favoritos`);
}

export function anadirFavorito(idUsuario, idLugar) {
  return peticion(`/usuarios/${idUsuario}/favoritos/${idLugar}`, { method: 'POST' });
}

export function quitarFavorito(idUsuario, idLugar) {
  return peticion(`/usuarios/${idUsuario}/favoritos/${idLugar}`, { method: 'DELETE' });
}