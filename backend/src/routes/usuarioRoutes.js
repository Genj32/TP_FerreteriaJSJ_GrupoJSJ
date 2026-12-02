const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuarioController");
const { requireAuth, requireRole } = require("../middlewares/auth");

// Rutas públicas de autenticación
router.post("/register", usuarioController.register);
router.post("/login", usuarioController.login);
router.get("/refresh-token", usuarioController.refreshToken);

// CRUD de usuarios (protegido: solo administrador)
router.get("/usuarios", requireAuth, requireRole("administrador"), usuarioController.index);
router.get("/usuarios/:id", requireAuth, requireRole("administrador"), usuarioController.show);
router.post("/usuarios", requireAuth, requireRole("administrador"), usuarioController.store);
router.put("/usuarios/:id", requireAuth, requireRole("administrador"), usuarioController.update);
router.delete("/usuarios/:id", requireAuth, requireRole("administrador"), usuarioController.destroy);

module.exports = router;