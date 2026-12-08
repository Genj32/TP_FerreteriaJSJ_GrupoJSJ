const jwt = require("jsonwebtoken");
const usuarioModel = require("../models/usuarioModel");
const { validarDatosUsuario } = require("../helpers/validacionUsuario");
const {
  generarAccessToken,
  generarRefreshToken,
  extraerTokenBearer,
} = require("../helpers/tokenHelper");

exports.registrar = async (req, res) => {
  const validacion = validarDatosUsuario(req.body, { esEdicion: false, validarRol: false });
  if (!validacion.valido) {
    return res.status(400).json({ success: false, message: validacion.message });
  }

  try {
    const usuario = await usuarioModel.crear(validacion.datos);
    res.status(201).json({ success: true, message: "Usuario registrado correctamente", usuario });
  } catch (error) {
    console.error(error);
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "Ya existe un usuario con ese email" });
    }
    res.status(500).json({ success: false, message: "Error al registrar usuario" });
  }
};

exports.iniciarSesion = async (req, res) => {
  const { email, contrasena } = req.body;
  if (!email || !contrasena) {
    return res.status(400).json({ success: false, message: "Email y contraseña son obligatorios" });
  }

  try {
    const usuario = await usuarioModel.validarLogin({
      email: email.trim().toLowerCase(),
      contrasena,
    });
    if (!usuario) {
      return res.status(401).json({ success: false, message: "Credenciales incorrectas" });
    }

    res.json({
      success: true,
      message: "Inicio de sesión exitoso",
      usuario,
      accessToken: generarAccessToken(usuario),
      refreshToken: generarRefreshToken(usuario),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error al iniciar sesión" });
  }
};

exports.renovarToken = (req, res) => {
  const token =
    extraerTokenBearer(req.headers.authorization) || req.body?.refreshToken;

  if (!token) {
    return res.status(401).json({ success: false, message: "Token no proporcionado o formato inválido" });
  }

  try {
    const usuario = jwt.verify(token, process.env.JWT_REFRESH_TOKEN_SECRET);
    res.json({ success: true, accessToken: generarAccessToken(usuario) });
  } catch (error) {
    res.status(401).json({ success: false, message: "Refresh token inválido o expirado" });
  }
};