export function HistorialPedidosVendedor({ pedidos }) {
  const historial = pedidos.filter((p) => p.estado !== "pendiente");
  const totalVendido = historial
    .filter((p) => p.estado === "confirmado")
    .reduce((total, p) => total + p.total, 0);

  return (
    <section className="vendedor-seccion">
      <h3>Historial de pedidos</h3>
      <p className="vendedor-subtitulo">
        Total vendido (confirmados):{" "}
        <strong>$ {totalVendido.toLocaleString("es-AR")}</strong>
      </p>

      {historial.length === 0 ? (
        <p className="vendedor-subtitulo">
          Todavía no hay pedidos en el historial
        </p>
      ) : (
        <table className="tabla-admin">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Productos</th>
              <th>Total</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {historial.map((pedido) => (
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
  );
}