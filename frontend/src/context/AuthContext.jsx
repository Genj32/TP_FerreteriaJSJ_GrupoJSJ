import { createContext, useContext,useEffect ,useState } from "react";
import { loginRequest, registerRequest } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    try {
      const guardado = localStorage.getItem("usuario");
      return guardado ? JSON.parse(guardado) : null;
    } catch {
      return null;
    }
  });

  async function login(email, password) {
    try {
      const data = await loginRequest(email, password);
      const accessToken = data.accessToken || data.token;
      const userData = data.usuario || data.user;

      if (!accessToken || !userData) return false;

      localStorage.setItem("accessToken", accessToken);
      if (data.refreshToken) {
        localStorage.setItem("refreshToken", data.refreshToken);
      }
      localStorage.setItem("usuario", JSON.stringify(userData));

      setUsuario(userData);
      return true;
    } catch {
      return false;
    }
  }

  async function registrar(datos) {
    try {
      const data = await registerRequest(datos);
      return { ok: true, data };
    } catch (error) {
      return { ok: false, message: error.message || "Error al registrar usuario" };
    }
  }

  function logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("usuario");
    setUsuario(null);
  }

  useEffect(() => {
    const manejarLogoutForzado = () => setUsuario(null);
    window.addEventListener("auth:logout", manejarLogoutForzado);
    return () => window.removeEventListener("auth:logout", manejarLogoutForzado);
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, login, registrar, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}