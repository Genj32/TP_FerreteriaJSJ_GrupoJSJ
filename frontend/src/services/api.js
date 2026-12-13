const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

function limpiarSesion() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("usuario");
  window.dispatchEvent(new Event("auth:logout"));
}

async function intentarRefreshToken() {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) return null;

  try {
    const res = await fetch(`${API_URL}/refresh-token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });

    if (!res.ok) return null;

    const data = await res.json().catch(() => ({}));
    const nuevoAccessToken = data.accessToken || data.token;
    if (!nuevoAccessToken) return null;

    localStorage.setItem("accessToken", nuevoAccessToken);
    if (data.refreshToken) {
      localStorage.setItem("refreshToken", data.refreshToken);
    }

    return nuevoAccessToken;
  } catch {
    return null;
  }
}

export async function apiFetch(endpoint, options = {}, esReintento = false) {
  const token = localStorage.getItem("accessToken");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const esRutaAuth =
    endpoint === "/login" ||
    endpoint === "/register" ||
    endpoint === "/refresh-token";

  if (response.status === 401 && !esRutaAuth && !esReintento) {
    const nuevoToken = await intentarRefreshToken();
    if (nuevoToken) {
      return apiFetch(endpoint, options, true);
    }
    limpiarSesion();
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && !esRutaAuth) {
      limpiarSesion();
    }
    throw new Error(
      data.message || data.mensaje || data.error || `Error en la petición (${response.status})`
    );
  }

  return data;
}