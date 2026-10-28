function CampoTexto({ id, etiqueta, tipo = 'text', valor, onChange, error, ayuda, ...resto }) {
  const idAyuda = `${id}-ayuda`;
  const idError = `${id}-error`;

  let describidoPor;
  if (error) describidoPor = idError;
  else if (ayuda) describidoPor = idAyuda;

  return (
    <div className="campo">
      <label htmlFor={id} className="campo__etiqueta">{etiqueta}</label>
      <input
        id={id}
        name={id}
        type={tipo}
        value={valor}
        onChange={onChange}
        className={error ? 'campo__entrada campo__entrada--error' : 'campo__entrada'}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describidoPor}
        {...resto}
      />
      {ayuda && !error && <p id={idAyuda} className="campo__ayuda">{ayuda}</p>}
      {error && (
        <p id={idError} className="campo__error">
          <span aria-hidden="true">⚠️</span> {error}
        </p>
      )}
    </div>
  );
}

export default CampoTexto;