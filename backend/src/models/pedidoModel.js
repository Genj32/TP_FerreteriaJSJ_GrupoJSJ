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

async function confirmar(id) {
  const conexion = await pool.getConnection();
  try {
    await conexion.beginTransaction();

    // FOR UPDATE bloquea el pedido para que no se confirme dos veces a la vez
    const [pedidos] = await conexion.query(
      "SELECT estado FROM pedidos WHERE id = ? FOR UPDATE",
      [id]
    );
    if (pedidos.length === 0) throw new Error("PEDIDO_NO_EXISTE");
    if (pedidos[0].estado !== "pendiente") throw new Error("PEDIDO_YA_PROCESADO"); // A

    const [items] = await conexion.query(
      "SELECT producto_id, cantidad FROM pedido_items WHERE pedido_id = ?",
      [id]
    );

    for (const item of items) {
      const alcanzo = await productoModel.descontarStock(item.producto_id, item.cantidad, conexion); // B
      if (!alcanzo) throw new Error("STOCK_INSUFICIENTE");
    }

    await conexion.query("UPDATE pedidos SET estado = 'confirmado' WHERE id = ?", [id]); // C
    await conexion.commit();
    return { id: Number(id), estado: "confirmado" };
  } catch (error) {
    await conexion.rollback();
    throw error;
  } finally {
    conexion.release();
  }
}

async function rechazar(id) {
  const [resultado] = await pool.query(
    "UPDATE pedidos SET estado = 'rechazado' WHERE id = ? AND estado = 'pendiente'",
    [id]
  );
  return resultado.affectedRows === 1;
}

// Sin usuarioId trae todos los pedidos; con usuarioId, solo los de ese usuario
async function obtenerTodos(usuarioId) {
  const filtro = usuarioId ? "WHERE p.usuario_id = ?" : "";

  const [pedidos] = await pool.query(
    `SELECT p.id, p.fecha, p.total, p.estado, u.nombre AS cliente
     FROM pedidos p
     LEFT JOIN usuarios u ON u.id = p.usuario_id
     ${filtro}
     ORDER BY p.fecha DESC`,
    usuarioId ? [usuarioId] : []
  );
  
  for (const pedido of pedidos) {
    const [items] = await pool.query(
      `SELECT i.producto_id, pr.nombre, i.cantidad, i.precio_unitario
       FROM pedido_items i
       JOIN productos pr ON pr.id = i.producto_id
       WHERE i.pedido_id = ?`,
      [pedido.id]
    );
    pedido.items = items;
  }

  return pedidos;
}


module.exports = { obtenerTodos, crear, confirmar, rechazar };