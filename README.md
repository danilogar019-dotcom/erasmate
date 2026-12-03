# ErasMate (front-end)

**ErasMate** es una aplicación web para estudiantes Erasmus en Canarias. Reúne en un solo sitio lugares útiles (playas, transporte, trámites, ocio y restaurantes), permite buscarlos y filtrarlos, ver el detalle de cada uno con su foto y guardar favoritos con una cuenta de usuario.

Este repositorio contiene el **front-end** en React. Los datos los sirve una API REST en Spring Boot que está en otro repositorio: **[erasmate-backend](https://github.com/danilogar019-dotcom/erasmate-backend)**.

Proyecto interdisciplinar de 2º DAM (IES El Rincón, curso 2026/2027). Autor: Daniel García López.

---

## Índice

1. [Funcionalidades](#1-funcionalidades)
2. [Tecnologías](#2-tecnologías)
3. [Requisitos](#3-requisitos)
4. [Instalación y arranque](#4-instalación-y-arranque)
5. [Estructura del proyecto](#5-estructura-del-proyecto)
6. [Rutas de la aplicación](#6-rutas-de-la-aplicación)
7. [Conexión con la API](#7-conexión-con-la-api)
8. [Sesión con token JWT](#8-sesión-con-token-jwt)
9. [Preferencias del usuario](#9-preferencias-del-usuario)
10. [Imágenes de los lugares](#10-imágenes-de-los-lugares)
11. [Ayuda (HelpNDoc)](#11-ayuda-helpndoc)
12. [Accesibilidad, PWA y rendimiento](#12-accesibilidad-pwa-y-rendimiento)
13. [Flujo de trabajo con Git](#13-flujo-de-trabajo-con-git)

---

## 1. Funcionalidades

- **Registro e inicio de sesión** con validación de los campos y mensajes de error claros.
- **Sesión con token JWT** que caduca a los 10 minutos: al caducar se cierra sola y hay que volver a iniciar sesión.
- **Lugares**: listado con buscador (texto y precio máximo, con validación) y filtros por ciudad y categoría. Los filtros activos se ven como chips que se pueden quitar uno a uno.
- **Detalle de un lugar** (`/lugares/:id`): foto, categoría, ciudad, precio, descripción, botón de favorito y enlace a Google Maps.
- **Favoritos**: añadir y quitar desde Lugares o desde el detalle, y verlos en el Perfil.
- **Perfil con preferencias**: ciudad y categoría preferidas (Lugares se abre ya filtrado) y tamaño del texto.
- **Modo claro y oscuro**, que se recuerda entre visitas.
- **Ayuda**: preguntas frecuentes y manual completo hecho con HelpNDoc (índice, palabras clave y buscador). Con **F1** se abre la ayuda de la pantalla actual.
- **PWA**: se puede instalar y funciona sin conexión con los últimos datos guardados.
- Página **404** para rutas que no existen y **ruta protegida** para el Perfil.

## 2. Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | Interfaz basada en componentes |
| Vite 8 | Servidor de desarrollo y compilación de producción |
| React Router 7 | Rutas, ruta protegida y navegación |
| CSS propio | Variables de color (modo claro/oscuro), diseño responsive *mobile first* |
| `fetch` | Llamadas a la API REST |
| `sessionStorage` / `localStorage` | Sesión con el token / tema y preferencias |
| Service Worker + Web App Manifest | PWA y uso sin conexión |
| ESLint | Revisión del código |

## 3. Requisitos

- **Node.js 20** o superior (con npm).
- El **backend [erasmate-backend](https://github.com/danilogar019-dotcom/erasmate-backend)** arrancado en `http://localhost:8081` (Java 25, Spring Boot y MariaDB/XAMPP). Sus pasos de instalación están en su README y en su manual de instalación.

## 4. Instalación y arranque

```bash
git clone https://github.com/danilogar019-dotcom/erasmate.git
cd erasmate
npm install
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Arranca en modo desarrollo en `http://localhost:5173` |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción en `http://localhost:5173` |
| `npm run lint` | Revisa el código con ESLint |

> El backend solo acepta peticiones (CORS) desde `http://localhost:5173`. Por eso `npm run preview` usa también ese puerto (ver `vite.config.js`).

## 5. Estructura del proyecto

```
erasmate/
├── index.html              # HTML base, manifest y metadatos
├── public/
│   ├── ayuda/              # Ayuda generada con HelpNDoc (HTML)
│   ├── img/lugares/        # Fotos de los lugares en WebP (400 y 800 px)
│   ├── icons/              # Iconos de la PWA
│   ├── manifest.json       # Web App Manifest
│   └── sw.js               # Service Worker (caché y modo sin conexión)
└── src/
    ├── main.jsx            # Arranque: BrowserRouter y registro del Service Worker
    ├── App.jsx             # Rutas de la aplicación
    ├── pages/              # Una página por ruta
    │   ├── Inicio.jsx, Lugares.jsx, DetalleLugar.jsx
    │   ├── Login.jsx, Registro.jsx, Perfil.jsx
    │   └── Ayuda.jsx, NoEncontrada.jsx
    ├── components/         # Componentes reutilizables
    │   ├── MenuSuperior.jsx, BotonTema.jsx, Tarjeta.jsx, ImagenLugar.jsx
    │   ├── CampoTexto.jsx, Aviso.jsx, ModalConfirmacion.jsx, FormularioPreferencias.jsx
    │   ├── RutaProtegida.jsx, AvisoConexion.jsx
    │   └── ControlSesion.jsx, AplicarPreferencias.jsx, AyudaF1.jsx   # no pintan nada, vigilan
    ├── services/
    │   └── api.js          # Todas las llamadas al backend
    ├── utils/
    │   ├── sesion.js       # Guardar, leer y cerrar la sesión (token JWT)
    │   ├── preferencias.js # Preferencias de cada usuario
    │   ├── lugares.js      # Iconos, precios y rutas de las fotos
    │   ├── ayuda.js        # Rutas de la ayuda y ayuda sensible al contexto
    │   └── validaciones.js # Expresiones regulares (email)
    └── styles/             # Una hoja de estilos por zona + variables.css
```

## 6. Rutas de la aplicación

| Ruta | Página | Acceso |
|---|---|---|
| `/` | Inicio | Público |
| `/lugares` | Lugares (buscador y filtros) | Público |
| `/lugares/:id` | Detalle de un lugar | Público |
| `/login` | Iniciar sesión | Público |
| `/registro` | Crear cuenta | Público |
| `/ayuda` | Ayuda | Público |
| `/perfil` | Perfil, favoritos y preferencias | **Protegida** (`RutaProtegida`) |
| `*` | Página no encontrada (404) | Público |

## 7. Conexión con la API

Todas las peticiones pasan por la función `peticion()` de `src/services/api.js`, que:

- Añade la cabecera `Content-Type: application/json` y, si hay sesión, `Authorization: Bearer <token>`.
- Convierte los errores del backend (`{ "error": "mensaje" }`) en mensajes que se enseñan al usuario.
- Si el servidor está apagado, muestra *"No se ha podido conectar con el servidor"*.

| Función | Método y endpoint |
|---|---|
| `obtenerCiudades()` / `obtenerCategorias()` | `GET /api/ciudades` · `GET /api/categorias` |
| `obtenerLugares(filtros)` | `GET /api/lugares?ciudad=&categoria=&texto=&precioMax=` |
| `obtenerLugar(id)` | `GET /api/lugares/{id}` |
| `registrarUsuario(datos)` | `POST /api/usuarios` |
| `iniciarSesion(datos)` | `POST /api/usuarios/login` (devuelve `{ token, usuario }`) |
| `obtenerFavoritos(id)` | `GET /api/usuarios/{id}/favoritos` 🔒 |
| `anadirFavorito(id, idLugar)` / `quitarFavorito(...)` | `POST` / `DELETE /api/usuarios/{id}/favoritos/{idLugar}` 🔒 |

🔒 = necesita token.

## 8. Sesión con token JWT

1. Al iniciar sesión, el backend devuelve un **token JWT** firmado que lleva el id del usuario y su caducidad (`exp`, 10 minutos).
2. El front guarda el usuario y el token en `sessionStorage` (`utils/sesion.js`) y manda el token en cada petición.
3. La sesión se cierra sola al caducar de dos formas:
   - `ControlSesion.jsx` programa un único `setTimeout` hasta la hora de `exp` y, al llegar, lleva al login con el aviso *"Tu sesión ha caducado. Vuelve a iniciar sesión."*
   - Si el backend responde **401**, `api.js` cierra la sesión y avisa a `ControlSesion` con el evento `sesion-caducada`.
4. `obtenerSesion()` comprueba la caducidad cada vez que se lee la sesión, así que el menú y la ruta protegida nunca usan un token caducado.

## 9. Preferencias del usuario

En **Perfil > Mis preferencias** cada usuario elige su ciudad y categoría preferidas y el tamaño del texto (normal, grande o muy grande).

- Se guardan en `localStorage` con la clave `preferencias_<idUsuario>`: cada usuario tiene las suyas y no se pierden al cerrar el navegador.
- **Lugares** se abre ya filtrado con esas preferencias (y lo indica con un aviso).
- El tamaño del texto se aplica a toda la web con el atributo `data-tamano-texto` en `<html>` (todos los tamaños están en `rem`).

## 10. Imágenes de los lugares

- Cada lugar tiene su foto en `public/img/lugares/`, con el nombre del lugar en minúsculas, sin tildes y con guiones: *Playa de Las Canteras* es `playa-de-las-canteras-400.webp` y `playa-de-las-canteras-800.webp`.
- El componente `ImagenLugar` las carga optimizadas: **WebP**, dos tamaños con `srcset`/`sizes`, `width` y `height` para no mover la página (CLS 0), `loading="lazy"` en las tarjetas y prioridad alta en el detalle (LCP).
- Si un lugar no tiene foto, se muestra el icono de su categoría en el mismo hueco.
- Para añadir un lugar nuevo, basta con crear sus dos archivos `.webp` con ese nombre.

## 11. Ayuda (HelpNDoc)

- El manual de ayuda se hace con **HelpNDoc** y se genera en formato **HTML** dentro de `public/ayuda/` (página principal: `index.html`).
- Tiene tabla de contenidos, palabras clave (índice) y buscador. El buscador funciona porque Vite sirve la ayuda desde un servidor web.
- Se abre desde **Ayuda > Abrir el manual de ayuda** o pulsando **F1** en cualquier pantalla. F1 abre el tema de la pantalla actual (`utils/ayuda.js`), usando el *Help ID* de cada tema como nombre de archivo:

| Pantalla | Tema (Help ID) |
|---|---|
| Inicio | `Introduccion` |
| Lugares | `Lugares` |
| Detalle de lugar | `DetalleLugar` |
| Login y Registro | `RegistroLogin` |
| Perfil | `Perfil` |

## 12. Accesibilidad, PWA y rendimiento

- **Accesibilidad**: `lang="es"`, etiquetas en todos los campos, mensajes de error asociados con `aria-describedby`, avisos con `role="alert"`/`status`, resultados con `aria-live`, foco visible, zonas táctiles de 48 px, contraste en modo claro y oscuro, textos solo para lectores de pantalla (`.sr-only`) y tamaño de texto configurable.
- **PWA**: `manifest.json` con iconos (incluido *maskable*) y `sw.js` con caché de los archivos de la app (primero caché) y de la API (primero red, y sin conexión los últimos datos guardados).
- **Rendimiento**: fotos en WebP con carga diferida, `scrollbar-gutter: stable` para evitar saltos (CLS) y Service Worker para cargas instantáneas.

## 13. Flujo de trabajo con Git

- `main`: versión estable y entregada.
- `develop`: rama de integración.
- `feature/<tarea>`: una rama por tarea (por ejemplo `feature/jwt`, `feature/detalle-imagenes`, `feature/preferencias`, `feature/ayuda`), que se fusiona en `develop` mediante *Pull Request*.
- Las tareas se organizan en el tablero de *Sprints* de GitHub Projects (Esperando, En proceso, En revisión, Finalizado).
