import { Fragment, useState } from "react";
import { useAuth } from "../../context/AuthContext";

const CAMPOS_REGISTRO = [
  { id: "reg-nombre", name: "nombre", label: "Nombre completo", type: "text", placeholder: "Ej: Martín Pérez", autoFocus: true },
  { id: "reg-email", name: "email", label: "Email", type: "email", placeholder: "martin@email.com" },
  { id: "reg-pass", name: "password", label: "Contraseña", type: "password", placeholder: "Mínimo 6 caracteres" },
];

export function ModalRegistro({ onClose, onRegistroExitoso }) {
  const { registrar } = useAuth();
  const [datos, setDatos] = useState({ nombre: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  async function manejarSubmit(e) {
    e.preventDefault();
    setError("");

    const nombre = datos.nombre.trim();
    const email = datos.email.trim().toLowerCase();
    const password = datos.password.trim();

    if (!nombre || !email || !password) {
      return setError("Completá todos los campos.");
    }
    if (password.length < 6) {
      return setError("La contraseña debe tener al menos 6 caracteres.");
    }

    setCargando(true);
    const resultado = await registrar({ nombre, email, password });
    setCargando(false);

    if (!resultado.ok) return setError(resultado.message);
    onRegistroExitoso(email, password);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form
        className="modal-box"
        onSubmit={manejarSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Crear cuenta de cliente</h3>

        {CAMPOS_REGISTRO.map(({ id, name, label, type, placeholder, autoFocus }) => (
          <Fragment key={id}>
            <label htmlFor={id}>{label}</label>
            <input
              id={id}
              name={name}
              type={type}
              placeholder={placeholder}
              value={datos[name]}
              onChange={handleChange}
              autoFocus={autoFocus}
            />
          </Fragment>
        ))}

        {error && <p className="login-error">{error}</p>}

        <div className="modal-acciones">
          <button
            type="button"
            className="btn-modal-secundario"
            onClick={onClose}
            disabled={cargando}
          >
            Cancelar
          </button>
          <button type="submit" className="btn-modal-primario" disabled={cargando}>
            {cargando ? "Registrando..." : "Registrarme"}
          </button>
        </div>
      </form>
    </div>
  );
}