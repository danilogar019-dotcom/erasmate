import { Link } from 'react-router-dom';

function Inicio() {
  return (
    <main>
      <h1>Bienvenido a ErasMate</h1>
      <p>Tu guía para vivir el Erasmus en Canarias.</p>

      <div>
        <Link to="/login" className="boton boton-primario">Iniciar sesión</Link>
        <Link to="/registro" className="boton boton-secundario">Crear cuenta</Link>
      </div>
    </main>
  );
}

export default Inicio;