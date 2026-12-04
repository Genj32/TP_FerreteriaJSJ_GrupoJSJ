import { apiFetch } from "./api";

export function obtenerUsuariosRequest() {
  return apiFetch("/usuarios");
}

export function crearUsuarioRequest(nuevoUsuario) {
  return apiFetch("/usuarios", {
    method: "POST",
    body: JSON.stringify(nuevoUsuario),
  });
}

export function editarUsuarioRequest(id, usuarioActualizado) {
  return apiFetch(`/usuarios/${id}`, {
    method: "PUT",
    body: JSON.stringify(usuarioActualizado),
  });
}

export function borrarUsuarioRequest(id) {
  return apiFetch(`/usuarios/${id}`, {
    method: "DELETE",
  });
}