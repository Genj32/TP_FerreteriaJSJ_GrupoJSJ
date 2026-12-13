import { useState } from "react";
import { useUsuarios } from "../../context/UsuarioContext";
import { useAuth } from "../../context/AuthContext";
import { FormularioUsuario } from "./FormularioUsuario";

export function AdminUsuariosTab() {
  const { usuarios, borrarUsuario, usuarioEditando, setUsuarioEditando } =
    useUsuarios();
  const { usuario: usuarioActual } = useAuth();

  const [mostrarForm, setMostrarForm] = useState(false);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [error, setError] = useState("");

  async function manejarBorrar(usuario) {
    if (eliminandoId !== null || usuario.id === usuarioActual?.id) return;

    const confirmado = window.confirm(
      `¿Seguro que querés eliminar a ${usuario.nombre} (${usuario.email})?`
    );
    if (!confirmado) return;

    setEliminandoId(usuario.id);
    setError("");

    const res = await borrarUsuario(usuario.id);
    if (!res?.ok) {
      setError(res?.message || "No se pudo eliminar el usuario.");
    }

    setEliminandoId(null);
  }

  return (
    <>
      <div className="admin-acciones">
        <p>{usuarios?.length || 0} usuarios</p>
        <button
          onClick={() => {
            setUsuarioEditando(null);
            setMostrarForm(true);
          }}
        >
          Nuevo Usuario
        </button>
      </div>

      {error && <p className="login-error">{error}</p>}

      {mostrarForm && (
        <FormularioUsuario
          key={usuarioEditando?.id ?? "nuevo"}
          onClose={() => setMostrarForm(false)}
        />
      )}

      <table className="tabla-admin">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios?.map((u) => {
            const esMismoUsuario = u.id === usuarioActual?.id;

            return (
              <tr key={u.id}>
                <td>{u.nombre}</td>
                <td>{u.email}</td>
                <td>{u.rol}</td>
                <td className="acciones-celda">
                  <button
                    className="btn-icono"
                    disabled={eliminandoId === u.id}
                    onClick={() => {
                      setUsuarioEditando(u);
                      setMostrarForm(true);
                    }}
                  >
                    ✏️
                  </button>
                  {esMismoUsuario ? (
                    <span className="texto-tu-cuenta">(Tu cuenta)</span>
                  ) : (
                    <button
                      className="btn-icono"
                      disabled={eliminandoId === u.id}
                      onClick={() => manejarBorrar(u)}
                    >
                      {eliminandoId === u.id ? "⏳" : "🗑️"}
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}