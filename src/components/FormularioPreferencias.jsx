import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Aviso from './Aviso';
import { obtenerCiudades, obtenerCategorias } from '../services/api';
import {
  obtenerPreferencias, guardarPreferencias, aplicarTamanoTexto, preferenciasPorDefecto,
} from '../utils/preferencias';

const tamanos = [
  { valor: 'normal', texto: 'Normal' },
  { valor: 'grande', texto: 'Grande' },
  { valor: 'muy-grande', texto: 'Muy grande' },
];

// Formulario de "Mis preferencias" del Perfil
function FormularioPreferencias({ idUsuario }) {
  const [preferencias, setPreferencias] = useState(() => obtenerPreferencias(idUsuario));
  const [ciudades, setCiudades] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [mensaje, setMensaje] = useState(null);

  // Opciones de los desplegables (las mismas que en Lugares)
  useEffect(() => {
    Promise.all([obtenerCiudades(), obtenerCategorias()])
      .then(([listaCiudades, listaCategorias]) => {
        setCiudades(listaCiudades);
        setCategorias(listaCategorias);
      })
      .catch((error) => setMensaje({ tipo: 'error', texto: error.message }));
  }, []);

  function cambiar(evento) {
    const { name, value } = evento.target;
    setPreferencias({ ...preferencias, [name]: value });
    setMensaje(null);
  }

  function guardar(evento) {
    evento.preventDefault();
    try {
      guardarPreferencias(idUsuario, preferencias);
      aplicarTamanoTexto(preferencias.tamanoTexto);
      setMensaje({ tipo: 'exito', texto: 'Preferencias guardadas. Se aplicarán cada vez que entres en Lugares.' });
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se han podido guardar las preferencias en este navegador.' });
    }
  }

  function restablecer() {
    setPreferencias(preferenciasPorDefecto);
    guardarPreferencias(idUsuario, preferenciasPorDefecto);
    aplicarTamanoTexto('normal');
    setMensaje({ tipo: 'exito', texto: 'Se han restablecido las preferencias por defecto.' });
  }

  return (
    <section className="perfil-preferencias" aria-labelledby="titulo-preferencias">
      <h2 id="titulo-preferencias">Mis preferencias</h2>
      <p>Elige tu ciudad y el tipo de sitio que más te interesa: <Link to="/lugares">Lugares</Link> se abrirá ya filtrado.</p>

      <form className="formulario" onSubmit={guardar}>
        <div className="campo">
          <label htmlFor="pref-ciudad" className="campo__etiqueta">Ciudad preferida</label>
          <select id="pref-ciudad" name="ciudad" className="campo__entrada" value={preferencias.ciudad} onChange={cambiar}>
            <option value="">Sin preferencia (todas)</option>
            {ciudades.map((ciudad) => (
              <option key={ciudad.idCiudad} value={ciudad.idCiudad}>{ciudad.nombre}</option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="pref-categoria" className="campo__etiqueta">Categoría preferida</label>
          <select id="pref-categoria" name="categoria" className="campo__entrada" value={preferencias.categoria} onChange={cambiar}>
            <option value="">Sin preferencia (todas)</option>
            {categorias.map((categoria) => (
              <option key={categoria.idCategoria} value={categoria.idCategoria}>{categoria.nombre}</option>
            ))}
          </select>
        </div>

        <fieldset className="campo perfil-preferencias__tamanos">
          <legend className="campo__etiqueta">Tamaño del texto</legend>
          {tamanos.map((tamano) => (
            <label key={tamano.valor} className="opcion-radio">
              <input
                type="radio"
                name="tamanoTexto"
                value={tamano.valor}
                checked={preferencias.tamanoTexto === tamano.valor}
                onChange={cambiar}
              />
              {tamano.texto}
            </label>
          ))}
        </fieldset>

        {mensaje && <Aviso tipo={mensaje.tipo}>{mensaje.texto}</Aviso>}

        <button type="submit" className="boton boton-primario">Guardar preferencias</button>
        <button type="button" className="boton boton-secundario" onClick={restablecer}>Restablecer</button>
      </form>
    </section>
  );
}

export default FormularioPreferencias;
