import { useState } from "react";
import Header from "../components/Header";
import { useProductos } from "../context/ProductoContext";
import { usePedidos } from "../context/PedidoContext";
import { InventarioKPIs } from "../components/InventarioKPIs";
import { AdminProductosTab } from "../components/AdminProductosTab";
import { AdminUsuariosTab } from "../components/AdminUsuariosTab";
import { AdminStockTab } from "../components/AdminStockTab";
import "../components/Formulario.css";
import "./Admin.css";

export default function Admin() {
  const { productos } = useProductos();
  const { pedidos } = usePedidos();
  const [pestaniaActiva, setPestaniaActiva] = useState("productos");

  return (
    <div className="contenedor-pagina">
      <Header titulo="Panel de administración" />

      <InventarioKPIs productos={productos} pedidos={pedidos} />

      <nav className="admin-subnav">
        <ul>
          <li
            className={pestaniaActiva === "productos" ? "activo" : ""}
            onClick={() => setPestaniaActiva("productos")}
          >
            Productos
          </li>
          <li
            className={pestaniaActiva === "usuarios" ? "activo" : ""}
            onClick={() => setPestaniaActiva("usuarios")}
          >
            Usuarios
          </li>
          <li
            className={pestaniaActiva === "stock" ? "activo" : ""}
            onClick={() => setPestaniaActiva("stock")}
          >
            Stock Crítico
          </li>
        </ul>
      </nav>

      <main>
        {pestaniaActiva === "productos" && <AdminProductosTab />}
        {pestaniaActiva === "usuarios" && <AdminUsuariosTab />}
        {pestaniaActiva === "stock" && <AdminStockTab />}
      </main>
    </div>
  );
}