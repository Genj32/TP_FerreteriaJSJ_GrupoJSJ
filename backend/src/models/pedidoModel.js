const pool = require("../../db");
const productoModel = require("./productoModel");

async function crear(usuarioId, items) {
  const conexion = await pool.getConnection();
  try {
    await conexion.beginTransaction();

    const [resultado] = await conexion.query(
      "INSERT INTO pedidos (usuario_id) VALUES (?)",
      [usuarioId]
    );
    const pedidoId = resultado.insertId; // 1

    let total = 0;
    for (const item of items) {
      const producto = await productoModel.obtenerPorId(item.productoId);
      if (!producto) throw new Error("PRODUCTO_NO_EXISTE");

      await conexion.query(
        "INSERT INTO pedido_items (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)",
        [pedidoId, producto.id, item.cantidad, producto.precio] // 2
      );
      total += item.cantidad * producto.precio; // 3
    }

    await conexion.query("UPDATE pedidos SET total = ? WHERE id = ?", [total, pedidoId]);
    await conexion.commit(); // 4
    return { id: pedidoId, total, estado: "pendiente" };
  } catch (error) {
    await conexion.rollback(); // 5
    throw error;
  } finally {
    conexion.release();
  }
}

module.exports = { crear };