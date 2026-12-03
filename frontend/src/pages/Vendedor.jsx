import Header from "../components/layout/Header";
import { useProductos } from "../context/ProductoContext";
import { usePedidos } from "../context/PedidoContext";
import { InventarioKPIs } from "../components/ui/InventarioKPIs";
import { PedidosPendientesVendedor } from "../components/vendedor/PedidosPendientesVendedor";
import { VentaMostradorForm } from "../components/vendedor/VentaMostradorForm";
import { TablaInventarioVendedor } from "../components/vendedor/TablaInventarioVendedor";
import { HistorialPedidosVendedor } from "../components/vendedor/HistorialPedidosVendedor";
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