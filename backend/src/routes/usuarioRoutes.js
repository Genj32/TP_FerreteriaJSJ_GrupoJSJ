const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const usuarioController = require("../controllers/usuarioController");
const { requireAuth, requireRole } = require("../middlewares/auth");

const soloAdmin = [requireAuth, requireRole("administrador")];

// Autenticación
router.post("/register", authController.registrar);
router.post("/login", authController.iniciarSesion);
router.post("/refresh-token", authController.renovarToken);

// CRUD de usuarios (Solo Admin)
router.get("/usuarios", soloAdmin, usuarioController.listar);
router.get("/usuarios/:id", soloAdmin, usuarioController.obtenerPorId);
router.post("/usuarios", soloAdmin, usuarioController.crear);
router.put("/usuarios/:id", soloAdmin, usuarioController.actualizar);
router.delete("/usuarios/:id", soloAdmin, usuarioController.eliminar);

module.exports = router;