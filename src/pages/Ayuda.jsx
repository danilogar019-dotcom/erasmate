const preguntas = [
  {
    pregunta: '¿Qué es ErasMate?',
    respuesta: 'Una app para estudiantes Erasmus en Canarias: recursos, ocio, lugares y eventos en un solo sitio.',
  },
  {
    pregunta: '¿Cómo creo una cuenta?',
    respuesta: 'Pulsa "Crear cuenta" en la pantalla de inicio, rellena tus datos y confirma tu contraseña.',
  },
  {
    pregunta: '¿Qué es el NIE y dónde lo pido?',
    respuesta: 'Es el número de identidad de extranjero. En Lugares, filtra por la categoría «Trámites» para ver las oficinas de Relaciones Internacionales de la ULPGC y la ULL, que te indican dónde pedir cita.',
  },
  {
    pregunta: '¿Puedo cambiar entre modo claro y oscuro?',
    respuesta: 'Sí, con el botón del menú superior. La app recuerda tu elección para la próxima vez.',
  },
];

import { RUTA_AYUDA } from '../utils/ayuda';

function Ayuda() {
  return (
    <main className="pagina-ayuda">
      <h1>Ayuda</h1>
      <p>Resolvemos las dudas más habituales sobre ErasMate.</p>

      {/* Manual de ayuda completo generado con HelpNDoc */}
      <section className="ayuda-manual" aria-labelledby="titulo-manual">
        <h2 id="titulo-manual">Manual de ayuda completo</h2>
        <p>
          Explica paso a paso todas las pantallas de ErasMate, con capturas, índice de contenidos,
          palabras clave y buscador.
        </p>
        <a href={RUTA_AYUDA} target="_blank" rel="noopener noreferrer" className="boton boton-primario">
          Abrir el manual de ayuda <span className="sr-only">(se abre en una pestaña nueva)</span>
        </a>
        <p className="ayuda-manual__consejo">
          Consejo: pulsa <kbd>F1</kbd> en cualquier pantalla para abrir la ayuda de esa pantalla.
        </p>
      </section>

      <section aria-labelledby="titulo-preguntas">
        <h2 id="titulo-preguntas">Preguntas frecuentes</h2>
        {preguntas.map((item) => (
          <details key={item.pregunta} className="pregunta">
            <summary>{item.pregunta}</summary>
            <p>{item.respuesta}</p>
          </details>
        ))}
      </section>

      <section className="ayuda-emergencia" aria-labelledby="titulo-emergencia">
        <h2 id="titulo-emergencia">
          <span aria-hidden="true">🚨</span> ¿Una emergencia?
        </h2>
        <p>
          Llama al <a href="tel:112">112</a>, gratis y desde cualquier teléfono.
        </p>
      </section>
    </main>
  );
}

export default Ayuda;