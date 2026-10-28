import { useState } from 'react';
import { Link } from 'react-router-dom';
import Aviso from '../components/Aviso';
import ModalConfirmacion from '../components/ModalConfirmacion';

function Perfil() {
  const [usuario, setUsuario] = useState(localStorage.getItem('usuario'));
  const [modalAbierto, setModalAbierto] = useState(false);
  const [sesionCerrada, setSesionCerrada] = useState(false);

  function cerrarSesion() {
    localStorage.removeItem('usuario');
    setUsuario(null);
    setModalAbierto(false);
    setSesionCerrada(true);
  }

  if (!usuario) {
    return (
      <main className="pagina-formulario">
        <h1>Mi perfil</h1>
        {sesionCerrada ? (
          <Aviso tipo="exito">
            Has cerrado sesión correctamente. Puedes volver a <Link to="/login">iniciar sesión</Link>.
          </Aviso>
        ) : (
          <Aviso tipo="aviso">
            Debes <Link to="/login">iniciar sesión</Link> para ver tu perfil.
          </Aviso>
        )}
      </main>
    );
  }

  return (
    <main className="pagina-formulario">
      <h1>Mi perfil</h1>
      <Aviso tipo="exito">Has iniciado sesión como {usuario}.</Aviso>

      <div className="formulario">
        <button type="button" className="boton boton-peligro" onClick={() => setModalAbierto(true)}>
          Cerrar sesión
        </button>
      </div>

      <ModalConfirmacion
        abierto={modalAbierto}
        titulo="¿Seguro que quieres cerrar sesión?"
        mensaje="Tendrás que volver a introducir tu email y contraseña."
        textoConfirmar="Cerrar sesión"
        onConfirmar={cerrarSesion}
        onCancelar={() => setModalAbierto(false)}
      />
    </main>
  );
}

export default Perfil;