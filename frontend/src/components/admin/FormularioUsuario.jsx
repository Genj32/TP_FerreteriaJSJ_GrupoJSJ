import { useState } from "react";
import { useUsuarios } from "../../context/UsuarioContext";
import { useAuth } from "../../context/AuthContext";
import "../productos/Formulario.css";

const ESTADO_INICIAL = {
  nombre: "",
  email: "",
  contrasena: "",
  rol: "cliente",
};

export function FormularioUsuario({ onClose }) {
  const { crearUsuario, editarUsuario, usuarioEditando } = useUsuarios();
  const { usuario: usuarioActual } = useAuth();

  const [usuario, setUsuario] = useState(() =>
    usuarioEditando
      ? {
          nombre: usuarioEditando.nombre || "",
          email: usuarioEditando.email || "",
          contrasena: "",
          rol: usuarioEditando.rol || "cliente",
        }
      : ESTADO_INICIAL
  );
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  const esMismoUsuario =
    Boolean(usuarioEditando) && usuarioEditando.id === usuarioActual?.id;

  const campos = [
    { name: "nombre", label: "Nombre:", type: "text", required: true },
    { name: "email", label: "Email:", type: "email", required: true },
    {
      name: "contrasena",
      label: `Contraseña${usuarioEditando ? " (opcional)" : ""}:`,
      type: "password",
      required: !usuarioEditando,
    },
  ];

  const handleChange = (e) => {
    setUsuario({ ...usuario, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setGuardando(true);

    const payload = {
      nombre: usuario.nombre.trim(),
      email: usuario.email.trim().toLowerCase(),
      rol: esMismoUsuario ? "administrador" : usuario.rol,
      ...(usuario.contrasena ? { contrasena: usuario.contrasena } : {}),
    };

    const res = usuarioEditando
      ? await editarUsuario(usuarioEditando.id, payload)
      : await crearUsuario(payload);

    setGuardando(false);
    if (res?.ok) onClose();
    else setError(res?.message || "No se pudo guardar el usuario.");
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <h2>{usuarioEditando ? "Editar Usuario" : "Nuevo Usuario"}</h2>
      {error && <p className="login-error">{error}</p>}

      {campos.map(({ name, label, type, required }) => (
        <div key={name}>
          <label>{label}</label>
          <input
            type={type}
            name={name}
            value={usuario[name]}
            onChange={handleChange}
            required={required}
          />
        </div>
      ))}

      <div>
        <label>Rol:</label>
        <select
          name="rol"
          value={usuario.rol}
          onChange={handleChange}
          disabled={esMismoUsuario}
          required
        >
          <option value="cliente">Cliente</option>
          <option value="vendedor">Vendedor</option>
          <option value="administrador">Administrador</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
        <button type="submit" disabled={guardando}>
          {guardando ? "Guardando..." : usuarioEditando ? "Actualizar" : "Guardar"}
        </button>
        <button
          type="button"
          onClick={onClose}
          disabled={guardando}
          style={{ backgroundColor: "#555" }}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}