function Tarjeta({ icono, titulo, descripcion }) {
  return (
    <article className="tarjeta">
      <span className="tarjeta__icono" aria-hidden="true">{icono}</span>
      <h3 className="tarjeta__titulo">{titulo}</h3>
      <p className="tarjeta__descripcion">{descripcion}</p>
    </article>
  );
}

export default Tarjeta;