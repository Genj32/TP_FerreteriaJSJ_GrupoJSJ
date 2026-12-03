import { useState } from "react";
import { useUsuarios } from "../../context/UsuarioContext";
import { apiFetch } from "../../services/api";

export function ModalRegistro({ onClose, onRegistroExitoso }) {
  const { usuarios, crearUsuario } = useUsuarios();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function manejarSubmit(e) {
    e.preventDefault();
    setError("");

    const nombreLimpio = nombre.trim();
    const emailLimpio = email.trim().toLowerCase();
    const passLimpia = password.trim();

    if (!nombreLimpio || !emailLimpio || !passLimpia) {
      setError("Completá todos los campos.");
      return;
    }

    if (passLimpia.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setCargando(true);

    try {
      await apiFetch("/register", {
        method: "POST",
        body: JSON.stringify({
          nombre: nombreLimpio,
          email: emailLimpio,
          contrasena: passLimpia,
        }),
      });
    } catch (err) {
      const esErrorDeRed =
        err instanceof TypeError ||
        err.message.toLowerCase().includes("failed to fetch");

      if (!esErrorDeRed) {
        setError(err.message);
        setCargando(false);
        return;
      }

      const existeLocal = usuarios.some(
        (u) => u.email.toLowerCase() === emailLimpio
      );
      if (existeLocal) {
        setError("Ese email ya está registrado.");
        setCargando(false);
        return;
      }

      crearUsuario({
        nombre: nombreLimpio,
        email: emailLimpio,
        password: passLimpia,
        rol: "cliente",
      });
    }

    setCargando(false);
    onRegistroExitoso(emailLimpio, passLimpia);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form
        className="modal-box"
        onSubmit={manejarSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Crear cuenta de cliente</h3>

        <label htmlFor="reg-nombre">Nombre completo</label>
        <input
          id="reg-nombre"
          type="text"
          placeholder="Ej: Martín Pérez"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          autoFocus
        />

        <label htmlFor="reg-email">Email</label>
        <input
          id="reg-email"
          type="email"
          placeholder="martin@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="reg-pass">Contraseña</label>
        <input
          id="reg-pass"
          type="password"
          placeholder="Mínimo 6 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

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
          <button
            type="submit"
            className="btn-modal-primario"
            disabled={cargando}
          >
            {cargando ? "Registrando..." : "Registrarme"}
          </button>
        </div>
      </form>
    </div>
  );
}