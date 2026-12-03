import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Aviso from '../components/Aviso';
import ImagenLugar from '../components/ImagenLugar';
import { obtenerLugar, obtenerFavoritos, anadirFavorito, quitarFavorito } from '../services/api';
import { obtenerSesion } from '../utils/sesion';
import { formatearPrecio } from '../utils/lugares';

// Página de detalle de un lugar: /lugares/:id
function DetalleLugar() {
  const { id } = useParams(); // el id viene de la URL
  const idUsuario = obtenerSesion()?.idUsuario;

  // Resultado de pedir el lugar al backend. Guardo también el id pedido:
  // mientras no coincida con el de la URL, la página está "cargando".
  const [resultado, setResultado] = useState({ id: null, lugar: null, error: '' });
  const [errorAccion, setErrorAccion] = useState('');
  const [esFavorito, setEsFavorito] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const cargando = resultado.id !== id;
  const lugar = resultado.lugar;
  const error = resultado.error;

  // Carga el lugar cada vez que cambia el id de la URL
  useEffect(() => {
    obtenerLugar(id)
      .then((datos) => {
        setResultado({ id, lugar: datos, error: '' });
        document.title = `${datos.nombre} | ErasMate`; // título de la pestaña
      })
      .catch((error) => {
        // 404 (no existe) o 400 (id que no es un número): el lugar no existe
        const texto = error.estado === 404 || error.estado === 400
          ? 'Este lugar no existe o ha sido eliminado.'
          : error.message;
        setResultado({ id, lugar: null, error: texto });
      });

    return () => { document.title = 'ErasMate'; };
  }, [id]);

  // Si hay sesión, mira si este lugar está en sus favoritos
  useEffect(() => {
    if (!idUsuario) return;
    obtenerFavoritos(idUsuario)
      .then((lista) => setEsFavorito(lista.some((l) => String(l.idLugar) === String(id))))
      .catch(() => {});
  }, [idUsuario, id]);

  async function cambiarFavorito() {
    setMensaje('');
    setErrorAccion('');
    try {
      if (esFavorito) {
        await quitarFavorito(idUsuario, lugar.idLugar);
        setEsFavorito(false);
        setMensaje('Se ha quitado de tus favoritos.');
      } else {
        await anadirFavorito(idUsuario, lugar.idLugar);
        setEsFavorito(true);
        setMensaje('Se ha añadido a tus favoritos.');
      }
    } catch (error) {
      setErrorAccion(error.message);
    }
  }

  // Enlace a Google Maps con el nombre del lugar y su ciudad
  const enlaceMapa = lugar
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lugar.nombre}, ${lugar.ciudad.nombre}`)}`
    : '';

  return (
    <main className="pagina-detalle">
      <nav aria-label="Ruta de navegación" className="migas">
        <Link to="/lugares">‹ Volver a Lugares</Link>
      </nav>

      {cargando && <p aria-live="polite">Cargando lugar…</p>}

      {!cargando && error && (
        <>
          <h1>Lugar no disponible</h1>
          <Aviso tipo="error">{error}</Aviso>
          <Link to="/lugares" className="boton boton-primario">Ver todos los lugares</Link>
        </>
      )}

      {!cargando && !error && lugar && (
        <article className="detalle-lugar">
          <ImagenLugar lugar={lugar} principal />

          <div className="detalle-lugar__contenido">
            <h1>{lugar.nombre}</h1>

            <ul className="detalle-lugar__etiquetas" aria-label="Datos del lugar">
              <li className="chip">{lugar.categoria.nombre}</li>
              <li className="chip">{lugar.ciudad.nombre}</li>
              <li className="chip">{formatearPrecio(lugar.precioAprox)}</li>
            </ul>

            <p className="detalle-lugar__descripcion">{lugar.descripcion}</p>

            {mensaje && <Aviso tipo="exito">{mensaje}</Aviso>}
            {errorAccion && <Aviso tipo="error">{errorAccion}</Aviso>}

            <div className="detalle-lugar__botones">
              {idUsuario ? (
                <button type="button" className="boton boton-primario" onClick={cambiarFavorito} aria-pressed={esFavorito}>
                  <span aria-hidden="true">{esFavorito ? '★' : '☆'}</span>
                  {esFavorito ? ' Quitar de favoritos' : ' Añadir a favoritos'}
                </button>
              ) : (
                <Link to="/login" state={{ desde: `/lugares/${lugar.idLugar}` }} className="boton boton-primario">
                  Inicia sesión para guardarlo en favoritos
                </Link>
              )}
              <a href={enlaceMapa} target="_blank" rel="noopener noreferrer" className="boton boton-secundario">
                Cómo llegar <span className="sr-only">(se abre Google Maps en una pestaña nueva)</span>
              </a>
            </div>
          </div>
        </article>
      )}
    </main>
  );
}

export default DetalleLugar;
