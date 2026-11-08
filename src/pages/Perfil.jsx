import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Aviso from '../components/Aviso';
import ModalConfirmacion from '../components/ModalConfirmacion';
import { obtenerSesion, cerrarSesion } from '../utils/sesion';

function Perfil() {
  // Solo se llega aquí con sesión iniciada (lo garantiza RutaProtegida)
  const usuario = obtenerSesion();
  const [modalAbierto, setModalAbierto] = useState(false);
  const navigate = useNavigate();

  function confirmarCierreSesion() {
    cerrarSesion();
    navigate('/login', {
      replace: true,
      state: { mensaje: 'Has cerrado sesión correctamente.' },
    });
  }

  return (
    <main className="pagina-formulario">
      <h1>Mi perfil</h1>
      <Aviso tipo="exito">Has iniciado sesión como {usuario.nombre}.</Aviso>

      <dl className="perfil-datos">
        <dt>Nombre</dt>
        <dd>{usuario.nombre}</dd>
        <dt>Email</dt>
        <dd>{usuario.email}</dd>
      </dl>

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
        onConfirmar={confirmarCierreSesion}
        onCancelar={() => setModalAbierto(false)}
      />
    </main>
  );
}

export default Perfil;