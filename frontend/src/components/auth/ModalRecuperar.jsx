export function ModalRecuperar({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3>Recuperar contraseña</h3>
        <p className="modal-texto">
          Contactá al administrador del sistema para restablecer tu clave o usá
          una de las cuentas de prueba:
        </p>
        <div className="modal-credenciales">
          <p>
            <strong>Admin:</strong> admin@jsj.com / admin123
          </p>
          <p>
            <strong>Vendedor:</strong> vendedor@jsj.com / vendedor123
          </p>
          <p>
            <strong>Cliente:</strong> cliente@jsj.com / cliente123
          </p>
        </div>
        <button type="button" className="btn-modal-primario" onClick={onClose}>
          Entendido
        </button>
      </div>
    </div>
  );
}