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
    respuesta: 'Es el número de identidad de extranjero. En la sección Recursos encontrarás los pasos y dónde pedir cita.',
  },
  {
    pregunta: '¿Puedo cambiar entre modo claro y oscuro?',
    respuesta: 'Sí, con el botón del menú superior. La app recuerda tu elección para la próxima vez.',
  },
];

function Ayuda() {
  return (
    <main className="pagina-ayuda">
      <h1>Ayuda</h1>
      <p>Resolvemos las dudas más habituales sobre ErasMate.</p>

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