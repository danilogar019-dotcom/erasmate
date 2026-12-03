import { useState } from 'react';
import { iconosCategoria, rutasImagen } from '../utils/lugares';

// Foto de un lugar, optimizada:
// - WebP en 2 tamaños: el navegador descarga solo el que necesita (srcSet + sizes)
// - width y height: el navegador reserva el hueco y la página no "salta" (CLS = 0)
// - loading="lazy" en las tarjetas: solo se descargan al acercarse a la pantalla
// - En el detalle es la imagen principal (LCP): se carga ya y con prioridad alta
// Si la foto no existe, se muestra el icono de la categoría en su lugar.
function ImagenLugar({ lugar, principal = false }) {
  const [fallo, setFallo] = useState(false);
  const { pequena, grande } = rutasImagen(lugar.nombre);

  if (fallo) {
    return (
      <div className="imagen-lugar imagen-lugar--vacia" aria-hidden="true">
        {iconosCategoria[lugar.categoria?.nombre] ?? '📍'}
      </div>
    );
  }

  return (
    <img
      className="imagen-lugar"
      src={principal ? grande : pequena}
      srcSet={`${pequena} 400w, ${grande} 800w`}
      sizes={principal ? '(min-width: 960px) 900px, 100vw' : '(min-width: 960px) 220px, (min-width: 600px) 50vw, 100vw'}
      width="800"
      height="500"
      alt={`Foto de ${lugar.nombre}`}
      loading={principal ? 'eager' : 'lazy'}
      fetchPriority={principal ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFallo(true)}
    />
  );
}

export default ImagenLugar;
