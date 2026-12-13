import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import {
  obtenerUsuariosRequest,
  crearUsuarioRequest,
  editarUsuarioRequest,
  borrarUsuarioRequest,
} from "../services/usuarioService";

const UsuarioContext = createContext();

export function UsuarioProvider({ children }) {
  const { usuario } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [cargando, setCargando] = useState(false);

  const esAdmin = usuario?.rol === "administrador";

  const cargarUsuarios = useCallback(async () => {
    setCargando(true);
    try {
      const data = await obtenerUsuariosRequest();
      setUsuarios(Array.isArray(data) ? data : data.results || data.usuarios || []);
    } catch (error) {
      console.error("Error al cargar usuarios:", error.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    if (!esAdmin) return;
    let activo = true;
    obtenerUsuariosRequest()
      .then((data) => {
        if (activo) {
          setUsuarios(Array.isArray(data) ? data : data.results || data.usuarios || []);
        }
      })
      .catch((error) => {
        console.error("Error al cargar usuarios:", error.message);
      })
      .finally(() => {
        if (activo) setCargando(false);
      });
    return () => {
      activo = false;
    };
  }, [esAdmin]);

  async function crearUsuario(nuevoUsuario) {
    try {
      await crearUsuarioRequest(nuevoUsuario);
      await cargarUsuarios();
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  }

  async function editarUsuario(id, usuarioActualizado) {
    try {
      await editarUsuarioRequest(id, usuarioActualizado);
      await cargarUsuarios();
      setUsuarioEditando(null);
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  }

  async function borrarUsuario(id) {
    try {
      await borrarUsuarioRequest(id);
      setUsuarios((prev) => prev.filter((u) => u.id !== id));
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  }

  return (
    <UsuarioContext.Provider
      value={{
        usuarios: esAdmin ? usuarios : [],
        cargando,
        cargarUsuarios,
        crearUsuario,
        borrarUsuario,
        editarUsuario,
        usuarioEditando,
        setUsuarioEditando,
      }}
    >
      {children}
    </UsuarioContext.Provider>
  );
}

export function useUsuarios() {
  return useContext(UsuarioContext);
}