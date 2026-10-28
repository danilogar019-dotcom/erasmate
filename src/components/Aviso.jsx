const iconos = {
  exito: '✅',
  error: '❌',
  aviso: '⚠️',
};

function Aviso({ tipo = 'aviso', children }) {
  return (
    <div className={`aviso aviso--${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      <span aria-hidden="true">{iconos[tipo]}</span>
      <p>{children}</p>
    </div>
  );
}

export default Aviso;