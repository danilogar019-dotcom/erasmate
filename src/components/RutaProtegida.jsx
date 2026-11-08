import { Navigate, useLocation } from 'react-router-dom';
import { obtenerSesion } from '../utils/sesion';

// Envuelve las páginas de la zona logueada: si no hay sesión, redirige al login
function RutaProtegida({ children }) {
  const location = useLocation();

  if (!obtenerSesion()) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          mensaje: 'Debes iniciar sesión para acceder a esta página.',
          tipo: 'aviso',
          desde: location.pathname,
        }}
      />
    );
  }

  return children;
}

export default RutaProtegida;