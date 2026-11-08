import { useEffect, useState } from 'react';
import Aviso from '../components/Aviso';
import { obtenerCiudades, obtenerCategorias, obtenerLugares } from '../services/api';

const iconosCategoria = {
  Playas: '🏖️',
  Transporte: '🚌',
  Trámites: '📄',
  Ocio: '🎉',
  Restaurantes: '🍽️',
};

const filtrosVacios = { ciudad: '', categoria: '' };
const mensajeSinConexion = 'No se ha podido conectar con el servidor. Comprueba que la API está arrancada.';

function formatearPrecio(precio) {
  if (precio === null || precio === undefined) return 'Precio no disponible';
  if (precio === 0) return 'Gratis';
  return `${precio.toLocaleString('es-ES', { minimumFractionDigits: 2 })} € aprox.`;
}

function Lugares() {
  const [ciudades, setCiudades] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [lugares, setLugares] = useState([]);
  const [filtros, setFiltros] = useState(filtrosVacios);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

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
      .catch(() => setError(mensajeSinConexion))
      .finally(() => setCargando(false));
  }, [filtros]);

  function cambiarFiltro(evento) {
    const { name, value } = evento.target;
    setCargando(true);
    setFiltros({ ...filtros, [name]: value });
  }

  function limpiarFiltros() {
    setCargando(true);
    setFiltros(filtrosVacios);
  }

  return (
    <main className="pagina-lugares">
      <h1>Lugares</h1>
      <p>Descubre sitios útiles y planes para tu Erasmus. Filtra por ciudad o por categoría.</p>

      <form className="filtros" onSubmit={(evento) => evento.preventDefault()} aria-label="Filtros de lugares">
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

        <button type="button" className="boton boton-secundario" onClick={limpiarFiltros}>
          Limpiar filtros
        </button>
      </form>

      {error && <Aviso tipo="error">{error}</Aviso>}

      {/* aria-live: los lectores de pantalla anuncian el número de resultados al filtrar */}
      <p className="lugares-resultado" aria-live="polite">
        {cargando ? 'Cargando lugares…' : `Se han encontrado ${lugares.length} ${lugares.length === 1 ? 'lugar' : 'lugares'}.`}
      </p>

      {!cargando && !error && lugares.length === 0 && (
        <Aviso tipo="aviso">No hay lugares con esos filtros. Prueba con otra ciudad o categoría.</Aviso>
      )}

      <ul className="cuadricula-tarjetas lista-lugares">
        {lugares.map((lugar) => (
          <li key={lugar.idLugar}>
            <article className="tarjeta">
              <span className="tarjeta__icono" aria-hidden="true">
                {iconosCategoria[lugar.categoria.nombre] ?? '📍'}
              </span>
              <h2 className="tarjeta__titulo">{lugar.nombre}</h2>
              <p className="tarjeta__descripcion">{lugar.descripcion}</p>
              <ul className="lugar__datos">
                <li><strong>Ciudad:</strong> {lugar.ciudad.nombre}</li>
                <li><strong>Categoría:</strong> {lugar.categoria.nombre}</li>
                <li><strong>Precio:</strong> {formatearPrecio(lugar.precioAprox)}</li>
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Lugares;