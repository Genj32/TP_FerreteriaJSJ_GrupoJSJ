const express = require("express");
const router = express.Router();
const pedidoController = require("../controllers/pedidoController");
const { requireAuth, requireRole } = require("../middlewares/auth");

// Cualquier usuario logueado puede hacer un pedido
router.post("/", requireAuth, pedidoController.crear);
// Cada usuario ve solamente sus pedidos
router.get("/mios", requireAuth, pedidoController.listarMios);

// Solo vendedor o administrador
router.get("/", requireAuth, requireRole("vendedor", "administrador"), pedidoController.listar);
router.put("/:id/confirmar", requireAuth, requireRole("vendedor", "administrador"), pedidoController.confirmar);
router.put("/:id/rechazar", requireAuth, requireRole("vendedor", "administrador"), pedidoController.rechazar);

module.exports = router;