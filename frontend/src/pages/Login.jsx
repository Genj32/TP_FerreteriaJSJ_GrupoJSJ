import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LoginForm } from "../components/auth/LoginForm";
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
      <LoginForm
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        error={error}
        mensajeExito={mensajeExito}
        onSubmit={manejarSubmit}
        onAbrirRecuperar={() => setModalRecuperar(true)}
        onAbrirRegistro={() => setModalRegistro(true)}
      />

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