const express = require("express");
const router = express.Router();
const productoController = require("../controllers/productoController");
const { requireAuth, requireRole } = require("../middlewares/auth");

// Públicas: cualquiera puede ver el catálogo
router.get("/", productoController.listar);
router.get("/:id", productoController.obtener);

// Protegidas: solo el administrador
router.post("/", requireAuth, requireRole("administrador"), productoController.crear);
router.put("/:id", requireAuth, requireRole("administrador"), productoController.actualizar);
router.delete("/:id", requireAuth, requireRole("administrador"), productoController.eliminar);

module.exports = router;