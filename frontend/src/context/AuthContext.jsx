import { createContext, useContext, useState } from "react";
import { apiFetch } from "../services/api";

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
      const data = await apiFetch("/login", {
        method: "POST",
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          contrasena: password,
        }),
      });

      const accessToken = data.accessToken || data.token;
      const refreshToken = data.refreshToken || null;
      const userData = data.usuario || data.user;

      if (!accessToken || !userData) {
        return false;
      }

      localStorage.setItem("accessToken", accessToken);
      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }
      localStorage.setItem("usuario", JSON.stringify(userData));

      setUsuario(userData);
      return true;
    } catch {
      return false;
    }
  }

  function logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("usuario");
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}