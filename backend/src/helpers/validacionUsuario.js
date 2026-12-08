const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLES_VALIDOS = ["administrador", "vendedor", "cliente"];

function validarDatosUsuario(body, { esEdicion = false, validarRol = false } = {}) {
  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const contrasena = typeof body.contrasena === "string" ? body.contrasena : "";
  const rol = body.rol ?? "cliente";

  if (!nombre || nombre.length < 2) {
    return { valido: false, message: "El nombre es obligatorio y debe tener al menos 2 caracteres" };
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return { valido: false, message: "El email no tiene un formato válido" };
  }

  if (!esEdicion) {
    if (!contrasena || contrasena.length < 6) {
      return { valido: false, message: "La contraseña es obligatoria y debe tener al menos 6 caracteres" };
    }
  } else if (contrasena.trim() !== "" && contrasena.length < 6) {
    return { valido: false, message: "La nueva contraseña debe tener al menos 6 caracteres" };
  }

  if (validarRol && !ROLES_VALIDOS.includes(rol)) {
    return { valido: false, message: "El rol seleccionado no es válido" };
  }

  return {
    valido: true,
    datos: {
      nombre,
      email,
      contrasena,
      rol: validarRol ? rol : "cliente",
    },
  };
}

module.exports = { validarDatosUsuario };