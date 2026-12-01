const pool = require("../../db");

function convertir(fila) {
  if (!fila) return fila;
  return { ...fila, precio: Number(fila.precio) };
}

async function obtenerTodos() {
  const [filas] = await pool.query("SELECT id, nombre, categoria, precio, stock, imagen FROM productos");
  return filas.map(convertir);
}

async function obtenerPorId(id) {
  const [filas] = await pool.query(
    "SELECT id, nombre, categoria, precio, stock, imagen FROM productos WHERE id = ?",
    [id]
  );
  return convertir(filas[0]);
}

async function crear({ nombre, categoria, precio, stock, imagen }) {
  const [resultado] = await pool.query(
    "INSERT INTO productos (nombre, categoria, precio, stock, imagen) VALUES (?, ?, ?, ?, ?)",
    [nombre, categoria, precio, stock, imagen || null]
  );
  return obtenerPorId(resultado.insertId);
}

async function actualizar(id, { nombre, categoria, precio, stock, imagen }) {
  await pool.query(
    "UPDATE productos SET nombre = ?, categoria = ?, precio = ?, stock = ?, imagen = ? WHERE id = ?",
    [nombre, categoria, precio, stock, imagen || null, id]
  );
  return obtenerPorId(id);
}

async function eliminar(id) {
  const [resultado] = await pool.query("DELETE FROM productos WHERE id = ?", [id]);
  return resultado.affectedRows > 0;
}

// conexion es opcional: dentro de una transacción de pedidos se le pasa la conexión de esa transacción
async function descontarStock(id, cantidad, conexion = pool) {
  const [resultado] = await conexion.query(
    "UPDATE productos SET stock = stock - ? WHERE id = ? AND stock >= ?",
    [cantidad, id, cantidad]
  );
  return resultado.affectedRows === 1;
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar, descontarStock };
