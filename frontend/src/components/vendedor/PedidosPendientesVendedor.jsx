import { useState } from "react";
import { useProductos } from "../../context/ProductoContext";
import { usePedidos } from "../../context/PedidoContext";

export function PedidosPendientesVendedor() {
  const { venderCarrito } = useProductos();
  const { pedidos, cambiarEstado } = usePedidos();

  const [mensajePedido, setMensajePedido] = useState("");
  const [procesandoId, setProcesandoId] = useState(null);

  const pendientes = pedidos.filter((p) => p.estado === "pendiente");

  async function confirmarPedido(pedido) {
    if (procesandoId !== null) return;
    setProcesandoId(pedido.id);
    setMensajePedido("");

    try {
      const ok = await venderCarrito(pedido.items);
      if (ok) {
        await cambiarEstado(pedido.id, "confirmado");
        setMensajePedido("Pedido confirmado y stock descontado");
      } else {
        setMensajePedido("No hay stock suficiente para confirmar este pedido");
      }
    } catch (err) {
      setMensajePedido(err.message || "No se pudo confirmar el pedido");
    } finally {
      setProcesandoId(null);
    }
  }

  async function rechazarPedido(pedido) {
    if (procesandoId !== null) return;
    setProcesandoId(pedido.id);
    setMensajePedido("");

    try {
      await cambiarEstado(pedido.id, "rechazado");
      setMensajePedido("Pedido rechazado");
    } catch (err) {
      setMensajePedido(err.message || "No se pudo rechazar el pedido");
    } finally {
      setProcesandoId(null);
    }
  }

  return (
    <section className="vendedor-seccion">
      <h3>Pedidos pendientes</h3>
      <p className="vendedor-subtitulo">
        {pendientes.length} pedidos esperando confirmación
      </p>

      {pendientes.length > 0 && (
        <table className="tabla-admin">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Productos</th>
              <th>Total</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pendientes.map((pedido) => {
              const enProceso = procesandoId === pedido.id;
              return (
                <tr key={pedido.id}>
                  <td className="celda-fecha">{pedido.fecha}</td>
                  <td className="celda-cliente">{pedido.cliente}</td>
                  <td>
                    {pedido.items
                      .map((i) => `${i.nombre} x${i.cantidad}`)
                      .join(", ")}
                  </td>
                  <td className="celda-total">
                    $ {pedido.total.toLocaleString("es-AR")}
                  </td>
                  <td className="acciones-celda">
                    <button
                      className="btn-confirmar"
                      onClick={() => confirmarPedido(pedido)}
                      disabled={enProceso}
                    >
                      {enProceso ? "Procesando..." : "Confirmar"}
                    </button>
                    <button
                      className="btn-rechazar"
                      onClick={() => rechazarPedido(pedido)}
                      disabled={enProceso}
                    >
                      Rechazar
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {mensajePedido && <p className="vendedor-feedback">{mensajePedido}</p>}
    </section>
  );
}