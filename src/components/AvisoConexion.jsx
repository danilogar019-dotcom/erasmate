import { useEffect, useState } from 'react';

function AvisoConexion() {
  const [enLinea, setEnLinea] = useState(navigator.onLine);

  useEffect(() => {
    const conectar = () => setEnLinea(true);
    const desconectar = () => setEnLinea(false);

    window.addEventListener('online', conectar);
    window.addEventListener('offline', desconectar);

    // Al quitar el componente, dejamos de escuchar los eventos
    return () => {
      window.removeEventListener('online', conectar);
      window.removeEventListener('offline', desconectar);
    };
  }, []);

  if (enLinea) return null;

  return (
    <div className="aviso-conexion" role="alert">
      <span aria-hidden="true">📡</span> Sin conexión a internet. Algunas funciones no estarán disponibles.
    </div>
  );
}

export default AvisoConexion;