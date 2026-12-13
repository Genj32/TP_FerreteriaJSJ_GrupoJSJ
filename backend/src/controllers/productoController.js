const productoModel = require("../models/productoModel");

function datosValidos({ nombre, categoria, precio, stock }) {
  return (
    typeof nombre === "string" && nombre.trim() !== "" &&
    typeof categoria === "string" && categoria.trim() !== "" &&
    Number(precio) >= 1 &&
    Number.isInteger(Number(stock)) && Number(stock) >= 0
  );
}

async function listar(req, res) {
  try {
    const productos = await productoModel.obtenerTodos();
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener los productos" });
  }
}

async function obtener(req, res) {
  try {
    const producto = await productoModel.obtenerPorId(req.params.id);
    if (!producto) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener el producto" });
  }
}

async function crear(req, res) {
  try {
    if (!datosValidos(req.body)) {
      return res.status(400).json({ mensaje: "Datos inválidos: revisá nombre, categoría, precio (>= 1) y stock (>= 0)" });
    }
    const nuevo = await productoModel.crear(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear el producto" });
  }
}

async function actualizar(req, res) {
  try {
    if (!datosValidos(req.body)) {
      return res.status(400).json({ mensaje: "Datos inválidos" });
    }
    const existente = await productoModel.obtenerPorId(req.params.id);
    if (!existente) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    const actualizado = await productoModel.actualizar(req.params.id, req.body);
    res.status(200).json(actualizado);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar el producto" });
  }
}

async function eliminar(req, res) {
  try {
    const borrado = await productoModel.eliminar(req.params.id);
    if (!borrado) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.status(200).json({ mensaje: "Producto eliminado" });
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(409).json({ mensaje: "No se puede eliminar: el producto figura en pedidos" });
    }
    res.status(500).json({ mensaje: "Error al eliminar el producto" });
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
