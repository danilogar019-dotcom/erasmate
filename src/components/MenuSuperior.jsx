import { Link, NavLink } from 'react-router-dom';
import BotonTema from './BotonTema';

function MenuSuperior() {
  return (
    <header className="menu-superior">
      <Link to="/" className="menu-superior__logo">ErasMate</Link>

      <nav aria-label="Menú principal">
        <ul className="menu-superior__enlaces">
          <li><NavLink to="/" end>Inicio</NavLink></li>
          <li><NavLink to="/lugares">Lugares</NavLink></li>
          <li><NavLink to="/ayuda">Ayuda</NavLink></li>
          <li><NavLink to="/login">Iniciar sesión</NavLink></li>
          <li><NavLink to="/perfil">Perfil</NavLink></li>
        </ul>
      </nav>

      <BotonTema />
    </header>
  );
}

export default MenuSuperior;