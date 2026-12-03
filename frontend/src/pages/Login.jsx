import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ModalRecuperar } from "../components/auth/ModalRecuperar";
import { ModalRegistro } from "../components/auth/ModalRegistro";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  const [modalRecuperar, setModalRecuperar] = useState(false);
  const [modalRegistro, setModalRegistro] = useState(false);

  useEffect(() => {
    function manejarTecla(e) {
      if (e.key === "Escape") {
        setModalRecuperar(false);
        setModalRegistro(false);
      }
    }
    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
  }, []);

  async function manejarSubmit(e) {
    e.preventDefault();
    setError("");
    setMensajeExito("");

    const isLogged = await login(email, password);
    if (isLogged) {
      navigate("/");
    } else {
      setError("Email o contraseña incorrectos");
    }
  }

  function manejarRegistroExitoso(emailNuevo, passNueva) {
    setEmail(emailNuevo);
    setPassword(passNueva);
    setError("");
    setModalRegistro(false);
    setMensajeExito("Cuenta creada con éxito. Ya podés ingresar.");
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={manejarSubmit}>
        <img src="/img/logo.png" alt="JSJ" className="login-logo" />
        <h2>Iniciar sesión</h2>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          placeholder="Contraseña"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="login-error">{error}</p>}
        {mensajeExito && <p className="login-exito">{mensajeExito}</p>}

        <button type="submit">Ingresar</button>

        <p className="login-links">
          <button
            type="button"
            className="link-boton"
            onClick={() => setModalRecuperar(true)}
          >
            ¿Olvidaste tu contraseña?
          </button>
        </p>
        <p className="login-links">
          ¿No tienes una cuenta?{" "}
          <button
            type="button"
            className="link-boton"
            onClick={() => setModalRegistro(true)}
          >
            Regístrate
          </button>
        </p>
      </form>

      {modalRecuperar && (
        <ModalRecuperar onClose={() => setModalRecuperar(false)} />
      )}

      {modalRegistro && (
        <ModalRegistro
          onClose={() => setModalRegistro(false)}
          onRegistroExitoso={manejarRegistroExitoso}
        />
      )}
    </div>
  );
}