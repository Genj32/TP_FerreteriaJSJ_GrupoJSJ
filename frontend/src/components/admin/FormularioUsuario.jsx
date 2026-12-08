import { useState, useEffect } from "react";
import { useUsuarios } from "../../context/UsuarioContext";
import "../productos/Formulario.css";

const ESTADO_INICIAL = {
  nombre: "",
  email: "",
  contrasena: "",
  rol: "cliente",
};

export function FormularioUsuario({ onClose }) {
  const { crearUsuario, editarUsuario, usuarioEditando } = useUsuarios();

  const [usuario, setUsuario] = useState(ESTADO_INICIAL);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (usuarioEditando) {
      setUsuario({
        nombre: usuarioEditando.nombre || "",
        email: usuarioEditando.email || "",
        contrasena: "",
        rol: usuarioEditando.rol || "cliente",
      });
    } else {
      setUsuario(ESTADO_INICIAL);
    }
    setError("");
  }, [usuarioEditando]);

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
      rol: usuario.rol,
      ...(usuario.contrasena ? { contrasena: usuario.contrasena } : {}),
    };

    const res = usuarioEditando
      ? await editarUsuario(usuarioEditando.id, payload)
      : await crearUsuario(payload);

    setGuardando(false);

    if (res?.ok) {
      onClose();
    } else {
      setError(res?.message || "No se pudo guardar el usuario.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <h2>{usuarioEditando ? "Editar Usuario" : "Nuevo Usuario"}</h2>

      {error && <p className="login-error">{error}</p>}

      <div>
        <label>Nombre:</label>
        <input
          type="text"
          name="nombre"
          value={usuario.nombre}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={usuario.email}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label>Contraseña {usuarioEditando ? "(opcional)" : ""}:</label>
        <input
          type="password"
          name="contrasena"
          value={usuario.contrasena}
          onChange={handleChange}
          required={!usuarioEditando}
        />
      </div>
      <div>
        <label>Rol:</label>
        <select name="rol" value={usuario.rol} onChange={handleChange} required>
          <option value="cliente">Cliente</option>
          <option value="vendedor">Vendedor</option>
          <option value="administrador">Administrador</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
        <button type="submit" disabled={guardando}>
          {guardando
            ? "Guardando..."
            : usuarioEditando
              ? "Actualizar"
              : "Guardar"}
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