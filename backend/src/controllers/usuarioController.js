const usuarioModel = require("../models/usuarioModel");
const jwt = require("jsonwebtoken");

// Registro público (siempre crea con rol 'cliente')
exports.register = async (req, res) => {
  const { nombre, email, contrasena } = req.body;

  if (!nombre || !email || !contrasena) {
    return res.status(400).json({
      success: false,
      message: "Todos los campos son obligatorios",
    });
  }

  try {
    const nuevoUsuario = await usuarioModel.create({
      nombre,
      email,
      contrasena,
      rol: "cliente",
    });
    res.status(201).json({
      success: true,
      message: "Usuario registrado correctamente",
      usuario: nuevoUsuario,
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Ya existe un usuario con ese email",
      });
    }
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error al intentar registrar al usuario",
    });
  }
};

// Login: valida credenciales y devuelve accessToken + refreshToken
exports.login = async (req, res) => {
  const { email, contrasena } = req.body;

  try {
    const usuario = await usuarioModel.login({ email, contrasena });

    if (!usuario) {
      return res.status(401).json({
        success: false,
        message: "Credenciales incorrectas",
      });
    }

    const payload = {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    };

    const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_TOKEN_SECRET, {
      expiresIn: "15m",
    });

    const refreshToken = jwt.sign(
      payload,
      process.env.JWT_REFRESH_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      message: "Inicio de sesión exitoso",
      usuario,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error al intentar iniciar sesión",
    });
  }
};

// Renovar accessToken usando el refreshToken en el header Authorization
exports.refreshToken = (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Token de autenticación no proporcionado",
    });
  }

  const [bearer, token] = authHeader.split(" ");
  if (bearer !== "Bearer" || !token) {
    return res.status(401).json({
      success: false,
      message: "Formato de token no válido",
    });
  }

  try {
    const usuario = jwt.verify(token, process.env.JWT_REFRESH_TOKEN_SECRET);
    const payload = {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    };

    const newAccessToken = jwt.sign(
      payload,
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" }
    );

    res.json({ success: true, accessToken: newAccessToken });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Refresh token inválido o expirado",
    });
  }
};

// --- CRUD DE USUARIOS (Solo Administrador) ---

exports.index = async (req, res) => {
  try {
    const results = await usuarioModel.all();
    res.json({ success: true, results });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error al intentar recuperar los usuarios",
    });
  }
};

exports.show = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await usuarioModel.find(id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "El usuario no existe",
      });
    }
    res.json({ success: true, result });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error al intentar recuperar el usuario",
    });
  }
};

exports.store = async (req, res) => {
  const { nombre, email, contrasena, rol } = req.body;
  try {
    const nuevoUsuario = await usuarioModel.create({
      nombre,
      email,
      contrasena,
      rol: rol || "cliente",
    });
    res.status(201).json({
      success: true,
      message: "Usuario creado correctamente",
      usuario: nuevoUsuario,
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Ya existe un usuario con ese email",
      });
    }
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error al intentar crear el usuario",
    });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { nombre, email, contrasena, rol } = req.body;
  try {
    const actualizado = await usuarioModel.update(id, {
      nombre,
      email,
      contrasena,
      rol,
    });
    if (!actualizado) {
      return res.status(404).json({
        success: false,
        message: "El usuario no existe",
      });
    }
    res.json({ success: true, message: "Usuario actualizado correctamente" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Ya existe otro usuario con ese email",
      });
    }
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error al intentar actualizar el usuario",
    });
  }
};

exports.destroy = async (req, res) => {
  const { id } = req.params;
  try {
    const eliminado = await usuarioModel.remove(id);
    if (!eliminado) {
      return res.status(404).json({
        success: false,
        message: "El usuario no existe",
      });
    }
    res.json({ success: true, message: "Usuario eliminado correctamente" });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error al intentar eliminar el usuario",
    });
  }
};