import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { abrirAyuda } from '../utils/ayuda';

// No pinta nada: al pulsar F1 abre la ayuda del tema de la página actual
// (ayuda sensible al contexto, como en los programas de escritorio)
function AyudaF1() {
  const { pathname } = useLocation();

  useEffect(() => {
    function alPulsarTecla(evento) {
      if (evento.key === 'F1') {
        evento.preventDefault(); // evita que se abra la ayuda del navegador
        abrirAyuda(pathname);
      }
    }
    window.addEventListener('keydown', alPulsarTecla);
    return () => window.removeEventListener('keydown', alPulsarTecla);
  }, [pathname]);

  return null;
}

export default AyudaF1;
