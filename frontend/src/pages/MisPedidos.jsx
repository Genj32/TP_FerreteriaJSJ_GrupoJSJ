import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import { usePedidos } from "../context/PedidoContext";
import "./Admin.css";
import "./Vendedor.css";

export default function MisPedidos() {
  const { pedidos } = usePedidos();
  const navigate = useNavigate();

  return (
    <div className="contenedor-pagina">
      <Header titulo="Mis pedidos" />

      <main>
        <section className="vendedor-seccion">
          <div className="vendedor-seccion-header">
            <div>
              <h3>Estado de tus pedidos</h3>
              <p className="vendedor-subtitulo">
                {pedidos.length}{" "}
                {pedidos.length === 1
                  ? "pedido realizado"
                  : "pedidos realizados"}
              </p>
            </div>

            <button
              className="btn-vender"
              onClick={() => navigate("/catalogo")}
            >
              Volver al catálogo
            </button>
          </div>

          {pedidos.length === 0 ? (
            <p className="vendedor-subtitulo">
              Todavía no hiciste ningún pedido
            </p>
          ) : (
            <table className="tabla-admin">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Productos</th>
                  <th>Total</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {pedidos.map((pedido) => (
                  <tr key={pedido.id}>
                    <td className="celda-fecha">{pedido.fecha}</td>
                    <td>
                      {pedido.items
                        .map((i) => `${i.nombre} x${i.cantidad}`)
                        .join(", ")}
                    </td>
                    <td className="celda-total">
                      $ {pedido.total.toLocaleString("es-AR")}
                    </td>
                    <td>
                      <span className={`estado-badge estado-${pedido.estado}`}>
                        {pedido.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}