import { apiFetch } from "./api";

export function loginRequest(email, password) {
  return apiFetch("/login", {
    method: "POST",
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      contrasena: password,
    }),
  });
}

export function registerRequest({ nombre, email, password }) {
  return apiFetch("/register", {
    method: "POST",
    body: JSON.stringify({
      nombre: nombre.trim(),
      email: email.trim().toLowerCase(),
      contrasena: password,
    }),
  });
}