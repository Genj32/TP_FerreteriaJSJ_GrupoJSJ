import Header from "../components/Header";
import { useProductos } from "../context/ProductoContext";
import { usePedidos } from "../context/PedidoContext";
import { InventarioKPIs } from "../components/InventarioKPIs";
import { PedidosPendientesVendedor } from "../components/PedidosPendientesVendedor";
import { VentaMostradorForm } from "../components/VentaMostradorForm";
import { TablaInventarioVendedor } from "../components/TablaInventarioVendedor";
import { HistorialPedidosVendedor } from "../components/HistorialPedidosVendedor";
import "./Admin.css";
import "./Vendedor.css";

export default function Vendedor() {
  const { productos } = useProductos();
  const { pedidos } = usePedidos();

  return (
    <div className="contenedor-pagina">
      <Header titulo="Panel de Vendedor" />

      <main>
        <InventarioKPIs productos={productos} pedidos={pedidos} />
        <PedidosPendientesVendedor />
        <VentaMostradorForm />
        <TablaInventarioVendedor productos={productos} />
        <HistorialPedidosVendedor pedidos={pedidos} />
      </main>
    </div>
  );
}