import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Aviso from '../components/Aviso';
import CampoTexto from '../components/CampoTexto';
// NUEVO: funciones de favoritos y sesión
import { obtenerCiudades, obtenerCategorias, obtenerLugares, obtenerFavoritos, anadirFavorito, quitarFavorito } from '../services/api';
import { obtenerSesion } from '../utils/sesion';
import { formatearPrecio } from '../utils/lugares';
import { obtenerPreferencias } from '../utils/preferencias';
import ImagenLugar from '../components/ImagenLugar';

// Filtros que se mandan al backend
const filtrosVacios = { ciudad: '', categoria: '', texto: '', precioMax: '' };
// Lo que el usuario escribe en el buscador (se aplica al pulsar "Buscar")
const busquedaVacia = { texto: '', precioMax: '' };

// Precio: solo números, con 2 decimales como mucho (15, 9.5, 9,50)
const patronPrecio = /^\d+([.,]\d{1,2})?$/;

// Devuelve un objeto con los errores; si está vacío, el formulario es válido
function validarBusqueda({ texto, precioMax }) {
  const errores = {};
  const textoLimpio = texto.trim();
  const precioLimpio = precioMax.trim();

  // Campo obligatorio: al menos uno de los dos
  if (!textoLimpio && !precioLimpio) {
    errores.texto = 'Escribe qué quieres buscar o indica un precio máximo.';
    return errores;
  }
  // Longitud del texto
  if (textoLimpio && (textoLimpio.length < 2 || textoLimpio.length > 50)) {
    errores.texto = 'La búsqueda debe tener entre 2 y 50 caracteres.';
  }
  // Formato y rango del precio
  if (precioLimpio) {
    if (!patronPrecio.test(precioLimpio)) {
      errores.precioMax = 'Escribe solo un número, por ejemplo 15 o 9,50.';
    } else if (Number(precioLimpio.replace(',', '.')) > 1000) {
      errores.precioMax = 'El precio máximo no puede pasar de 1000 €.';
    }
  }
  return errores;
}
const mensajeSinConexion = 'No se ha podido conectar con el servidor. Comprueba que la API está arrancada.';

function Lugares() {
  const [ciudades, setCiudades] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [lugares, setLugares] = useState([]);
  // Al entrar, si hay sesión, los filtros empiezan con la ciudad y la categoría preferidas del usuario
  const [filtros, setFiltros] = useState(() => {
    const { ciudad, categoria } = obtenerPreferencias(obtenerSesion()?.idUsuario);
    return { ...filtrosVacios, ciudad, categoria };
  });
  const [conPreferencias] = useState(() => {
    const { ciudad, categoria } = obtenerPreferencias(obtenerSesion()?.idUsuario);
    return Boolean(ciudad || categoria);
  });
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  // NUEVO: lo que escribe el usuario en el buscador y sus errores de validación
  const [busqueda, setBusqueda] = useState(busquedaVacia);
  const [errores, setErrores] = useState({});

  // NUEVO: si hay sesión, guardo los ids de los lugares favoritos del usuario
  const idUsuario = obtenerSesion()?.idUsuario;
  const [idsFavoritos, setIdsFavoritos] = useState([]);

  // Carga las opciones de los filtros (ciudades y categorías) una sola vez
  useEffect(() => {
    Promise.all([obtenerCiudades(), obtenerCategorias()])
      .then(([listaCiudades, listaCategorias]) => {
        setCiudades(listaCiudades);
        setCategorias(listaCategorias);
      })
      .catch(() => setError(mensajeSinConexion));
  }, []);

  // Carga los lugares cada vez que cambian los filtros
  useEffect(() => {
    obtenerLugares(filtros)
      .then((lista) => {
        setLugares(lista);
        setError('');
      })
      // El mensaje viene de api.js: el error del backend o el de "sin conexión"
      .catch((error) => setError(error.message))
      .finally(() => setCargando(false));
  }, [filtros]);

  // NUEVO: carga los favoritos del usuario (solo si ha iniciado sesión)
  useEffect(() => {
    if (!idUsuario) return;
    obtenerFavoritos(idUsuario)
      .then((lista) => setIdsFavoritos(lista.map((lugar) => lugar.idLugar)))
      .catch(() => setError(mensajeSinConexion));
  }, [idUsuario]);

  function cambiarFiltro(evento) {
    const { name, value } = evento.target;
    setCargando(true);
    setFiltros({ ...filtros, [name]: value });
  }

  // NUEVO: guarda lo que escribe el usuario y quita el error de ese campo al corregirlo
  function cambiarBusqueda(evento) {
    const { name, value } = evento.target;
    setBusqueda({ ...busqueda, [name]: value });
    setErrores({ ...errores, [name]: '' });
  }

  // NUEVO: al pulsar "Buscar" valida, y solo si no hay errores aplica el texto y el precio
  function buscar(evento) {
    evento.preventDefault();
    const nuevosErrores = validarBusqueda(busqueda);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return; // hay errores: no se envía nada

    setCargando(true);
    setFiltros({
      ...filtros, // mantiene la ciudad y la categoría que ya estaban
      texto: busqueda.texto.trim(),
      precioMax: busqueda.precioMax.trim().replace(',', '.'),
    });
  }

  // NUEVO: quita un solo filtro y deja los demás como estaban
  function quitarFiltro(campo) {
    setCargando(true);
    setFiltros({ ...filtros, [campo]: '' });
    if (campo === 'texto' || campo === 'precioMax') {
      setBusqueda({ ...busqueda, [campo]: '' });
    }
  }

  function limpiarFiltros() {
    setCargando(true);
    setFiltros(filtrosVacios);
    setBusqueda(busquedaVacia);
    setErrores({});
  }

  // lista de filtros activos para pintar los chips
  const nombreCiudad = ciudades.find((c) => String(c.idCiudad) === String(filtros.ciudad))?.nombre;
  const nombreCategoria = categorias.find((c) => String(c.idCategoria) === String(filtros.categoria))?.nombre;
  const filtrosActivos = [
    filtros.ciudad && { campo: 'ciudad', texto: `Ciudad: ${nombreCiudad ?? filtros.ciudad}` },
    filtros.categoria && { campo: 'categoria', texto: `Categoría: ${nombreCategoria ?? filtros.categoria}` },
    filtros.texto && { campo: 'texto', texto: `Texto: "${filtros.texto}"` },
    filtros.precioMax !== '' && { campo: 'precioMax', texto: `Hasta ${filtros.precioMax} €` },
  ].filter(Boolean); // quita los que están vacíos

  // NUEVO: añade o quita un lugar de favoritos según si ya lo era
  async function cambiarFavorito(idLugar) {
    try {
      if (idsFavoritos.includes(idLugar)) {
        await quitarFavorito(idUsuario, idLugar);
        setIdsFavoritos(idsFavoritos.filter((id) => id !== idLugar));
      } else {
        await anadirFavorito(idUsuario, idLugar);
        setIdsFavoritos([...idsFavoritos, idLugar]);
      }
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <main className="pagina-lugares">
      <h1>Lugares</h1>
      <p>Descubre sitios útiles y planes para tu Erasmus. Busca por nombre o filtra por ciudad, categoría o precio.</p>

      <form className="filtros" onSubmit={buscar} noValidate aria-label="Buscar y filtrar lugares">
        <CampoTexto
          id="texto"
          etiqueta="Buscar"
          valor={busqueda.texto}
          onChange={cambiarBusqueda}
          error={errores.texto}
          ayuda="Nombre o descripción del lugar (2 a 50 caracteres)."
          placeholder="Ej.: playa, guagua…"
          maxLength={50}
        />

        <CampoTexto
          id="precioMax"
          etiqueta="Precio máximo (€)"
          valor={busqueda.precioMax}
          onChange={cambiarBusqueda}
          error={errores.precioMax}
          ayuda="Entre 0 y 1000. Pon 0 para ver solo lo gratis."
          placeholder="Ej.: 15"
          inputMode="decimal"
        />

        <div className="campo">
          <label htmlFor="ciudad" className="campo__etiqueta">Ciudad</label>
          <select id="ciudad" name="ciudad" className="campo__entrada" value={filtros.ciudad} onChange={cambiarFiltro}>
            <option value="">Todas las ciudades</option>
            {ciudades.map((ciudad) => (
              <option key={ciudad.idCiudad} value={ciudad.idCiudad}>{ciudad.nombre}</option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="categoria" className="campo__etiqueta">Categoría</label>
          <select id="categoria" name="categoria" className="campo__entrada" value={filtros.categoria} onChange={cambiarFiltro}>
            <option value="">Todas las categorías</option>
            {categorias.map((categoria) => (
              <option key={categoria.idCategoria} value={categoria.idCategoria}>{categoria.nombre}</option>
            ))}
          </select>
        </div>

        <div className="filtros__botones">
          <button type="submit" className="boton boton-primario" disabled={cargando}>
            Buscar
          </button>
          <button type="button" className="boton boton-secundario" onClick={limpiarFiltros}>
            Limpiar filtros
          </button>
        </div>
      </form>

      {/* Aviso de que se han aplicado las preferencias guardadas en el Perfil */}
      {conPreferencias && (
        <Aviso tipo="exito">
          Se han aplicado tus preferencias del <Link to="/perfil">perfil</Link>. Puedes quitarlas con los filtros de abajo.
        </Aviso>
      )}

      {/* NUEVO: chips con los filtros activos; cada uno se quita sin perder los demás */}
      {filtrosActivos.length > 0 && (
        <div className="filtros-activos">
          <p className="filtros-activos__titulo">Filtros activos:</p>
          <ul className="filtros-activos__lista">
            {filtrosActivos.map((filtro) => (
              <li key={filtro.campo}>
                <span className="chip">
                  {filtro.texto}
                  <button
                    type="button"
                    className="chip__quitar"
                    onClick={() => quitarFiltro(filtro.campo)}
                    aria-label={`Quitar filtro ${filtro.texto}`}
                  >
                    ✕
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* NUEVO: confirmación de que el filtro se ha aplicado */}
      {!cargando && !error && filtrosActivos.length > 0 && lugares.length > 0 && (
        <Aviso tipo="exito">
          Filtros aplicados correctamente: {lugares.length} {lugares.length === 1 ? 'resultado' : 'resultados'}.
        </Aviso>
      )}

      {error && <Aviso tipo="error">{error}</Aviso>}

      {/* aria-live: los lectores de pantalla anuncian el número de resultados al filtrar */}
      <p className="lugares-resultado" aria-live="polite">
        {cargando ? 'Cargando lugares…' : `Se han encontrado ${lugares.length} ${lugares.length === 1 ? 'lugar' : 'lugares'}.`}
      </p>

      {!cargando && !error && lugares.length === 0 && (
        <Aviso tipo="aviso">No hay lugares con esos filtros. Prueba a quitar alguno o pulsa «Limpiar filtros».</Aviso>
      )}

      <ul className="cuadricula-tarjetas lista-lugares">
        {lugares.map((lugar) => (
          <li key={lugar.idLugar}>
            <article className="tarjeta">
              <ImagenLugar lugar={lugar} />
              <h2 className="tarjeta__titulo">
                <Link to={`/lugares/${lugar.idLugar}`}>{lugar.nombre}</Link>
              </h2>
              <p className="tarjeta__descripcion">{lugar.descripcion}</p>
              <ul className="lugar__datos">
                <li><strong>Ciudad:</strong> {lugar.ciudad.nombre}</li>
                <li><strong>Categoría:</strong> {lugar.categoria.nombre}</li>
                <li><strong>Precio:</strong> {formatearPrecio(lugar.precioAprox)}</li>
              </ul>

              <Link to={`/lugares/${lugar.idLugar}`} className="boton boton-secundario lugar__detalle">
                Ver detalle <span className="sr-only">de {lugar.nombre}</span>
              </Link>

              {/* NUEVO: botón de favorito, solo si hay sesión iniciada */}
              {idUsuario && (
                <button
                  type="button"
                  className="boton boton-secundario lugar__favorito"
                  onClick={() => cambiarFavorito(lugar.idLugar)}
                  aria-pressed={idsFavoritos.includes(lugar.idLugar)}
                >
                  <span aria-hidden="true">{idsFavoritos.includes(lugar.idLugar) ? '★' : '☆'}</span>
                  {idsFavoritos.includes(lugar.idLugar) ? ' Quitar de favoritos' : ' Añadir a favoritos'}
                </button>
              )}
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Lugares;