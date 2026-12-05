require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());

app.get("/api/salud", (req, res) => {
  res.status(200).json({ ok: true, mensaje: "API Ferretería JSJ funcionando" });
});

const PUERTO = process.env.PORT || 3000;
app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});

app.use("/api", require("./src/routes/usuarioRoutes"));
app.use("/api/productos", require("./src/routes/productoRoutes"));
app.use("/api/pedidos", require("./src/routes/pedidoRoutes"));
app.use( (req, res) => {
  res.status(404).json({ success: false, message: "Ruta no encontrada" });
});