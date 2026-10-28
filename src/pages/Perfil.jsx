import { Link } from 'react-router-dom';
import Aviso from '../components/Aviso';

function Perfil() {
  const usuario = localStorage.getItem('usuario');

  return (
    <main className="pagina-formulario">
      <h1>Mi perfil</h1>
      {usuario ? (
        <Aviso tipo="exito">Has iniciado sesión como {usuario}.</Aviso>
      ) : (
        <Aviso tipo="aviso">
          Debes <Link to="/login">iniciar sesión</Link> para ver tu perfil.
        </Aviso>
      )}
    </main>
  );
}

export default Perfil;