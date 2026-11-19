import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

// PWA: registro el Service Worker (public/sw.js) cuando la página termina de cargar.
// Solo en la versión compilada (npm run build), porque en desarrollo la caché
// haría que no se vieran los cambios al guardar.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((registro) => console.log('Service Worker registrado. Scope:', registro.scope))
      .catch((error) => console.error('Error al registrar el Service Worker:', error));
  });
}
