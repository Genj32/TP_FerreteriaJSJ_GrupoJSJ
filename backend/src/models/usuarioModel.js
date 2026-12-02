const connection = require("../../db");
const bcrypt = require("bcrypt");

exports.listar = async () => {
  const [results] = await connection.query(
    "SELECT id, nombre, email, rol, fecha_creacion FROM usuarios ORDER BY id ASC"
  );
  return results;
};

exports.buscarPorId = async (id) => {
  const [results] = await connection.query(
    "SELECT id, nombre, email, rol, fecha_creacion FROM usuarios WHERE id = ?",
    [id]
  );
  return results[0] || null;
};

exports.crear = async ({ nombre, email, contrasena, rol = "cliente" }) => {
  const contrasenaHash = await bcrypt.hash(contrasena, 10);
  const [result] = await connection.query(
    "INSERT INTO usuarios (nombre, email, contrasena, rol) VALUES (?, ?, ?, ?)",
    [nombre, email, contrasenaHash, rol]
  );
  return { id: result.insertId, nombre, email, rol };
};

exports.validarLogin = async ({ email, contrasena }) => {
  const [results] = await connection.query(
    "SELECT id, nombre, email, contrasena, rol FROM usuarios WHERE email = ?",
    [email]
  );
  const usuario = results[0];
  if (!usuario) return null;

  const esValida = await bcrypt.compare(contrasena, usuario.contrasena);
  if (!esValida) return null;

  return {
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol,
  };
};

exports.actualizar = async (id, { nombre, email, contrasena, rol }) => {
  if (contrasena && contrasena.trim() !== "") {
    const contrasenaHash = await bcrypt.hash(contrasena, 10);
    const [result] = await connection.query(
      "UPDATE usuarios SET nombre = ?, email = ?, contrasena = ?, rol = ? WHERE id = ?",
      [nombre, email, contrasenaHash, rol, id]
    );
    return result.affectedRows > 0;
  }

  const [result] = await connection.query(
    "UPDATE usuarios SET nombre = ?, email = ?, rol = ? WHERE id = ?",
    [nombre, email, rol, id]
  );
  return result.affectedRows > 0;
};

exports.eliminar = async (id) => {
  const [result] = await connection.query("DELETE FROM usuarios WHERE id = ?", [
    id,
  ]);
  return result.affectedRows > 0;
};