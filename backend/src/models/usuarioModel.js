const connection = require("../../db");
const bcrypt = require("bcrypt");

// Listar todos los usuarios (sin devolver la contraseña)
exports.all = async () => {
  const query = `
    SELECT id, nombre, email, rol, fecha_creacion
    FROM usuarios
    ORDER BY id ASC
  `;
  const [results] = await connection.query(query);
  return results;
};

// Buscar un usuario por ID (sin devolver la contraseña)
exports.find = async (id) => {
  const query = `
    SELECT id, nombre, email, rol, fecha_creacion
    FROM usuarios
    WHERE id = ?
  `;
  const [results] = await connection.query(query, [id]);
  return results.length === 1 ? results[0] : null;
};

// Crear usuario encriptando la contraseña con bcrypt
exports.create = async ({ nombre, email, contrasena, rol = "cliente" }) => {
  const contrasenaHash = await bcrypt.hash(contrasena, 10);
  const query = `
    INSERT INTO usuarios (nombre, email, contrasena, rol)
    VALUES (?, ?, ?, ?)
  `;
  const [result] = await connection.query(query, [
    nombre,
    email,
    contrasenaHash,
    rol,
  ]);
  return { id: result.insertId, nombre, email, rol };
};

// Validar login: busca por email y compara la contraseña con el hash
exports.login = async ({ email, contrasena }) => {
  const query = `
    SELECT id, nombre, email, contrasena, rol
    FROM usuarios
    WHERE email = ?
  `;
  const [results] = await connection.query(query, [email]);

  if (results.length !== 1) return null;

  const usuario = results[0];
  const esValida = await bcrypt.compare(contrasena, usuario.contrasena);

  if (!esValida) return null;

  // Devolvemos el usuario sin el hash de la contraseña
  return {
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol,
  };
};

// Actualizar usuario (si viene contraseña nueva la encripta; si viene vacía la deja igual)
exports.update = async (id, { nombre, email, contrasena, rol }) => {
  if (contrasena && contrasena.trim() !== "") {
    const contrasenaHash = await bcrypt.hash(contrasena, 10);
    const query = `
      UPDATE usuarios
      SET nombre = ?, email = ?, contrasena = ?, rol = ?
      WHERE id = ?
    `;
    const [result] = await connection.query(query, [
      nombre,
      email,
      contrasenaHash,
      rol,
      id,
    ]);
    return result.affectedRows > 0;
  } else {
    const query = `
      UPDATE usuarios
      SET nombre = ?, email = ?, rol = ?
      WHERE id = ?
    `;
    const [result] = await connection.query(query, [nombre, email, rol, id]);
    return result.affectedRows > 0;
  }
};

// Eliminar usuario por ID
exports.remove = async (id) => {
  const query = `DELETE FROM usuarios WHERE id = ?`;
  const [result] = await connection.query(query, [id]);
  return result.affectedRows > 0;
};