import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Aviso from '../components/Aviso';
import ModalConfirmacion from '../components/ModalConfirmacion';
import FormularioPreferencias from '../components/FormularioPreferencias';
import { obtenerSesion, cerrarSesion } from '../utils/sesion';
// NUEVO: funciones de favoritos
import { obtenerFavoritos, quitarFavorito } from '../services/api';

function Perfil() {
  // Solo se llega aquí con sesión iniciada (lo garantiza RutaProtegida)
  const usuario = obtenerSesion();
  const [modalAbierto, setModalAbierto] = useState(false);
  const navigate = useNavigate();

  // NUEVO: lista de lugares favoritos del usuario
  const [favoritos, setFavoritos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // NUEVO: al entrar al perfil, pido los favoritos a la API
  useEffect(() => {
    obtenerFavoritos(usuario.idUsuario)
      .then((lista) => setFavoritos(lista))
      .catch((error) => setError(error.message))
      .finally(() => setCargando(false));
  }, [usuario.idUsuario]);

  // NUEVO: quita el lugar de favoritos en la BD y luego de la lista
  async function quitar(idLugar) {
    try {
      await quitarFavorito(usuario.idUsuario, idLugar);
      setFavoritos(favoritos.filter((lugar) => lugar.idLugar !== idLugar));
    } catch (error) {
      setError(error.message);
    }
  }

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

      {/* NUEVO: sección de favoritos */}
      <section className="perfil-favoritos" aria-labelledby="titulo-favoritos">
        <h2 id="titulo-favoritos">Mis favoritos</h2>

        {error && <Aviso tipo="error">{error}</Aviso>}
        {cargando && <p aria-live="polite">Cargando favoritos…</p>}

        {!cargando && !error && favoritos.length === 0 && (
          <Aviso tipo="aviso">
            Todavía no tienes favoritos. Añádelos desde <Link to="/lugares">Lugares</Link>.
          </Aviso>
        )}

        <ul className="perfil-favoritos__lista">
          {favoritos.map((lugar) => (
            <li key={lugar.idLugar} className="perfil-favoritos__item">
              <div>
                <strong>{lugar.nombre}</strong>
                <p>{lugar.ciudad.nombre} · {lugar.categoria.nombre}</p>
              </div>
              <button type="button" className="boton boton-secundario" onClick={() => quitar(lugar.idLugar)}>
                Quitar
              </button>
            </li>
          ))}
        </ul>
      </section>

      <FormularioPreferencias idUsuario={usuario.idUsuario} />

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