import { Link } from 'react-router-dom';
import Tarjeta from '../components/Tarjeta';

const secciones = [
  {
    icono: '📄',
    titulo: 'Recursos',
    descripcion: 'Alojamiento, transporte, trámites como el NIE y el empadronamiento, sanidad y emergencias.',
  },
  {
    icono: '🎉',
    titulo: 'Ocio',
    descripcion: 'Planes y actividades para disfrutar de tu tiempo libre.',
  },
  {
    icono: '📍',
    titulo: 'Lugares',
    descripcion: 'Playas, rutas, bibliotecas y sitios recomendados cerca de ti.',
  },
  {
    icono: '📅',
    titulo: 'Eventos',
    descripcion: 'Quedadas y eventos para conocer a otros estudiantes Erasmus.',
  },
];

function Inicio() {
  return (
    <main>
      <section className="inicio-bienvenida">
        <h1>Bienvenido a ErasMate</h1>
        <p>Tu guía para vivir el Erasmus en Canarias.</p>
        <div className="inicio-bienvenida__botones">
          <Link to="/login" className="boton boton-primario">Iniciar sesión</Link>
          <Link to="/registro" className="boton boton-secundario">Crear cuenta</Link>
        </div>
      </section>

      <section aria-labelledby="titulo-secciones">
        <h2 id="titulo-secciones">¿Qué puedes hacer en ErasMate?</h2>
        <div className="cuadricula-tarjetas">
          {secciones.map((seccion) => (
            <Tarjeta
              key={seccion.titulo}
              icono={seccion.icono}
              titulo={seccion.titulo}
              descripcion={seccion.descripcion}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Inicio;