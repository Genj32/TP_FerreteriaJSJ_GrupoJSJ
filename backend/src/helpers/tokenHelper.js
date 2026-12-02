const jwt = require("jsonwebtoken");

const armarPayload = (usuario) => ({
  id: usuario.id,
  nombre: usuario.nombre,
  email: usuario.email,
  rol: usuario.rol,
});

exports.generarAccessToken = (usuario) =>
  jwt.sign(armarPayload(usuario), process.env.JWT_ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });

exports.generarRefreshToken = (usuario) =>
  jwt.sign(armarPayload(usuario), process.env.JWT_REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });

exports.extraerTokenBearer = (authHeader) => {
  if (!authHeader) return null;
  const [bearer, token] = authHeader.split(" ");
  return bearer === "Bearer" && token ? token : null;
};