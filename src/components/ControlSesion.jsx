import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { obtenerSesion, cerrarSesion, caducidadToken } from '../utils/sesion';

// No pinta nada: vigila la sesión y la cierra cuando caduca el token JWT
function ControlSesion() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function caducar() {
      cerrarSesion();
      navigate('/login', {
        replace: true,
        state: { mensaje: 'Tu sesión ha caducado. Vuelve a iniciar sesión.', tipo: 'aviso' },
      });
    }

    // 1) Si el backend responde 401 (lo avisa api.js con el evento "sesion-caducada")
    window.addEventListener('sesion-caducada', caducar);

    // 2) Un único temporizador hasta la hora exacta en la que caduca el token
    const sesion = obtenerSesion();
    let temporizador;
    if (sesion) {
      temporizador = setTimeout(caducar, caducidadToken(sesion.token) - Date.now());
    }

    // Limpieza al cambiar de página o al desmontar el componente
    return () => {
      window.removeEventListener('sesion-caducada', caducar);
      clearTimeout(temporizador);
    };
  }, [navigate, location.pathname]);

  return null;
}

export default ControlSesion;
