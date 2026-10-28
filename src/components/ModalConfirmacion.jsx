import { useEffect, useRef } from 'react';

function ModalConfirmacion({ abierto, titulo, mensaje, textoConfirmar, onConfirmar, onCancelar }) {
  const dialogo = useRef(null);

  // Abre o cierra el <dialog> según la prop "abierto"
  useEffect(() => {
    if (abierto) {
      dialogo.current.showModal();
    } else {
      dialogo.current.close();
    }
  }, [abierto]);

  return (
    <dialog ref={dialogo} className="modal" onCancel={onCancelar} aria-labelledby="modal-titulo">
      <h2 id="modal-titulo">{titulo}</h2>
      <p>{mensaje}</p>
      <div className="modal__botones">
        <button type="button" className="boton boton-secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="button" className="boton boton-peligro" onClick={onConfirmar}>
          {textoConfirmar}
        </button>
      </div>
    </dialog>
  );
}

export default ModalConfirmacion;