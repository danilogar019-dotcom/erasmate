// Service Worker de ErasMate
// Es un script que el navegador ejecuta en segundo plano. Intercepta las peticiones
// para que la app cargue más rápido y funcione aunque no haya conexión.

// Si cambio algo de este archivo, subo la versión para que se borre la caché vieja
const CACHE_APP = 'erasmate-app-v4'; // HTML, JS, CSS, iconos y fuentes
const CACHE_API = 'erasmate-api-v4'; // últimas respuestas del backend
const URL_API = 'http://localhost:8081';

// Archivos que se guardan nada más instalar el Service Worker
const ARCHIVOS_BASE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

// 1. INSTALACIÓN: guardo en caché lo necesario para abrir la app sin conexión
self.addEventListener('install', (evento) => {
  evento.waitUntil(guardarArchivosBase());
  self.skipWaiting(); // se activa sin esperar a cerrar las pestañas abiertas
});

async function guardarArchivosBase() {
  const cache = await caches.open(CACHE_APP);
  // cache: 'reload' para no coger versiones viejas de la caché del navegador
  await cache.addAll(ARCHIVOS_BASE.map((ruta) => new Request(ruta, { cache: 'reload' })));
  const respuesta = await fetch('/index.html', { cache: 'reload' });
  await guardarRecursosDelHtml(await respuesta.text());
}

// Vite pone un código a los JS y CSS al compilar (index-a1b2c3.js),
// así que leo sus nombres del index.html y también los guardo
async function guardarRecursosDelHtml(html) {
  const cache = await caches.open(CACHE_APP);
  const recursos = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
  await cache.addAll(recursos);
}

// 2. ACTIVACIÓN: borro las cachés de versiones anteriores
self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys().then((nombres) =>
      Promise.all(
        nombres
          .filter((nombre) => nombre !== CACHE_APP && nombre !== CACHE_API)
          .map((nombre) => caches.delete(nombre))
      )
    )
  );
  self.clients.claim(); // controla ya las páginas abiertas
});

// 3. PETICIONES: decido de dónde sale cada respuesta
self.addEventListener('fetch', (evento) => {
  const peticion = evento.request;
  if (peticion.method !== 'GET') return; // login, registro, favoritos... van siempre a la red

  const url = new URL(peticion.url);

  if (url.origin === URL_API) {
    // Datos del backend: primero la red (datos actualizados) y, si no hay conexión, los últimos guardados
    evento.respondWith(primeroRed(peticion, CACHE_API));
  } else if (peticion.mode === 'navigate' && !url.pathname.startsWith('/ayuda/')) {
    // Páginas (/, /lugares, /login...): es una SPA, así que sin conexión devuelvo el index.html guardado.
    // Las páginas de la ayuda de HelpNDoc (/ayuda/...) no entran aquí: son HTML propios y no deben
    // guardarse como si fueran el index.html de la app
    evento.respondWith(paginaPrimeroRed(peticion, evento));
  } else if (url.origin === self.location.origin || url.hostname.includes('fonts.g')) {
    // JS, CSS, iconos y fuentes de Google: primero la caché (carga instantánea)
    evento.respondWith(primeroCache(peticion));
  }
});

// Con conexión: descargo la página y actualizo la copia del index.html y sus JS/CSS
// (así, si hago una build nueva, la versión offline también se actualiza).
// Sin conexión: devuelvo el index.html guardado.
async function paginaPrimeroRed(peticion, evento) {
  try {
    const respuesta = await fetch(peticion);
    const copia = respuesta.clone();
    evento.waitUntil(
      copia.text().then(async (html) => {
        const cache = await caches.open(CACHE_APP);
        await cache.put('/index.html', new Response(html, { headers: { 'Content-Type': 'text/html' } }));
        await guardarRecursosDelHtml(html);
      })
    );
    return respuesta;
  } catch {
    return (await caches.match('/index.html', { ignoreVary: true })) || Response.error();
  }
}

async function primeroRed(peticion, nombreCache) {
  try {
    const respuesta = await fetch(peticion);
    if (respuesta.ok) {
      const cache = await caches.open(nombreCache);
      cache.put(peticion, respuesta.clone());
    }
    return respuesta;
  } catch {
    // ignoreVary: Spring manda la cabecera "Vary: Origin", y sin esto a veces no encuentra la respuesta guardada
    const guardada = await caches.match(peticion, { ignoreVary: true });
    return guardada || Response.error(); // sin caché: la app enseña su aviso de "sin conexión"
  }
}

async function primeroCache(peticion) {
  // ignoreVary: el servidor manda "Vary: Origin" y el navegador pide los JS y CSS con la
  // cabecera Origin (por el atributo crossorigin), así que sin esto no encuentra la copia guardada
  const guardada = await caches.match(peticion, { ignoreVary: true });
  if (guardada) return guardada;
  try {
    const respuesta = await fetch(peticion);
    if (respuesta.ok || respuesta.type === 'opaque') {
      const cache = await caches.open(CACHE_APP);
      cache.put(peticion, respuesta.clone());
    }
    return respuesta;
  } catch {
    return Response.error(); // sin conexión y sin copia guardada
  }
}
