import { Link, NavLink, useLocation } from 'react-router-dom';
import BotonTema from './BotonTema';
import { obtenerSesion } from '../utils/sesion';

function MenuSuperior() {
  // useLocation hace que el menú se vuelva a pintar en cada cambio de página,
  // así detecta al momento si se ha iniciado o cerrado sesión
  useLocation();
  const usuario = obtenerSesion();

  return (
    <header className="menu-superior">
      <Link to="/" className="menu-superior__logo">ErasMate</Link>

      <nav aria-label="Menú principal">
        <ul className="menu-superior__enlaces">
          <li><NavLink to="/" end>Inicio</NavLink></li>
          <li><NavLink to="/lugares">Lugares</NavLink></li>
          <li><NavLink to="/ayuda">Ayuda</NavLink></li>
          {usuario ? (
            <li><NavLink to="/perfil">Perfil</NavLink></li>
          ) : (
            <li><NavLink to="/login">Iniciar sesión</NavLink></li>
          )}
        </ul>
      </nav>

      <BotonTema />
    </header>
  );
}

export default MenuSuperior;