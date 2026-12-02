const usuarioModel = require("../models/usuarioModel");

exports.listar = async (req, res) => {
  try {
    const results = await usuarioModel.listar();
    res.json({ success: true, results });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error al recuperar usuarios" });
  }
};

exports.obtenerPorId = async (req, res) => {
  try {
    const result = await usuarioModel.buscarPorId(req.params.id);
    if (!result) return res.status(404).json({ success: false, message: "El usuario no existe" });
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error al recuperar el usuario" });
  }
};

exports.crear = async (req, res) => {
  try {
    const usuario = await usuarioModel.crear(req.body);
    res.status(201).json({ success: true, message: "Usuario creado correctamente", usuario });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "Ya existe un usuario con ese email" });
    }
    res.status(500).json({ success: false, message: "Error al crear el usuario" });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const actualizado = await usuarioModel.actualizar(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ success: false, message: "El usuario no existe" });
    res.json({ success: true, message: "Usuario actualizado correctamente" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "Ya existe otro usuario con ese email" });
    }
    res.status(500).json({ success: false, message: "Error al actualizar el usuario" });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const eliminado = await usuarioModel.eliminar(req.params.id);
    if (!eliminado) return res.status(404).json({ success: false, message: "El usuario no existe" });
    res.json({ success: true, message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error al eliminar el usuario" });
  }
};