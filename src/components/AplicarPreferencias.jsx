import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { obtenerSesion } from '../utils/sesion';
import { obtenerPreferencias, aplicarTamanoTexto } from '../utils/preferencias';

// No pinta nada: en cada cambio de página aplica el tamaño de letra
// del usuario con sesión iniciada (o el normal si no hay sesión)
function AplicarPreferencias() {
  const location = useLocation();

  useEffect(() => {
    const idUsuario = obtenerSesion()?.idUsuario;
    aplicarTamanoTexto(obtenerPreferencias(idUsuario).tamanoTexto);
  }, [location.pathname]);

  return null;
}

export default AplicarPreferencias;
