import { useEffect, useState } from 'react';

// Tema al abrir la app: el guardado o, si no hay, el del sistema
function temaInicial() {
  const guardado = localStorage.getItem('tema');
  if (guardado) return guardado;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';
}

function BotonTema() {
  const [tema, setTema] = useState(temaInicial);

  // Cada vez que cambia el tema, se aplica a la página y se guarda
  useEffect(() => {
    document.documentElement.setAttribute('data-tema', tema);
    localStorage.setItem('tema', tema);
  }, [tema]);

  function cambiarTema() {
    setTema(tema === 'claro' ? 'oscuro' : 'claro');
  }

  const esOscuro = tema === 'oscuro';

  return (
    <button type="button" className="boton boton-secundario" onClick={cambiarTema}>
      <span aria-hidden="true">{esOscuro ? '☀️' : '🌙'}</span>
      {esOscuro ? 'Modo claro' : 'Modo oscuro'}
    </button>
  );
}

export default BotonTema;