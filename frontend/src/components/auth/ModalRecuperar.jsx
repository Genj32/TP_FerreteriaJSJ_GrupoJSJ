export function ModalRecuperar({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3>Recuperar contraseña</h3>
                <p className="modal-texto">
          Contactá al administrador del sistema para restablecer tu clave.
        </p>
        <button type="button" className="btn-modal-primario" onClick={onClose}>
          Entendido
        </button>
      </div>
    </div>
  );
}