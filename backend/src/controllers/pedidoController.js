const pedidoModel = require("../models/pedidoModel");

async function listar(req, res) {
  try {
    const pedidos = await pedidoModel.obtenerTodos();
    res.status(200).json(pedidos);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener los pedidos" });
  }
}
async function listarMios(req, res) {
  try {
    const pedidos = await pedidoModel.obtenerTodos(req.user.id);
    res.status(200).json(pedidos);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener tus pedidos" });
  }
}



async function crear(req, res) {
  try {
    const { items } = req.body;
    const itemsValidos =
      Array.isArray(items) &&
      items.length > 0 &&
      items.every((i) => Number.isInteger(i.cantidad) && i.cantidad >= 1);

    if (!itemsValidos) {
      return res.status(400).json({ mensaje: "El pedido no tiene productos válidos" });
    }

    const pedido = await pedidoModel.crear(req.user.id, items);
    res.status(201).json(pedido);
  } catch (error) {
    if (error.message === "PRODUCTO_NO_EXISTE") {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.status(500).json({ mensaje: "Error al crear el pedido" });
  }
}

async function confirmar(req, res) {
  try {
    const resultado = await pedidoModel.confirmar(req.params.id);
    res.status(200).json(resultado);
  } catch (error) {
    if (error.message === "PEDIDO_NO_EXISTE") {
      return res.status(404).json({ mensaje: "Pedido no encontrado" });
    }
    if (error.message === "PEDIDO_YA_PROCESADO") {
      return res.status(409).json({ mensaje: "El pedido ya fue procesado" });
    }
    if (error.message === "STOCK_INSUFICIENTE") {
      return res.status(409).json({ mensaje: "No hay stock suficiente" });
    }
    res.status(500).json({ mensaje: "Error al confirmar el pedido" });
  }
}

async function rechazar(req, res) {
  try {
    const rechazado = await pedidoModel.rechazar(req.params.id);
    if (!rechazado) {
      return res.status(409).json({ mensaje: "El pedido no existe o ya fue procesado" });
    }
    res.status(200).json({ mensaje: "Pedido rechazado" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al rechazar el pedido" });
  }
}
module.exports = { listar, listarMios, crear, confirmar, rechazar };