// Dirección de la API de Spring Boot (proyecto erasmate-backend)
const API_URL = 'http://localhost:8081/api';

// Función base: hace la petición y gestiona los errores de la API
async function peticion(ruta, opciones = {}) {
  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opciones,
    });
  } catch {
    // fetch falla si el servidor está apagado o no hay conexión
    throw new Error('No se ha podido conectar con el servidor. Inténtalo más tarde.');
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
    throw new Error(mensaje);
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