import { useState } from "react";
import { StockBadge } from "../ui/StockBadge";

export function TablaInventarioVendedor({ productos }) {
  const [soloCritico, setSoloCritico] = useState(true);

  const listaFiltrada = soloCritico
    ? productos.filter((p) => Number(p.stock) <= 10)
    : productos;

  return (
    <section className="vendedor-seccion">
      <div className="vendedor-seccion-header">
        <div>
          <h3>Estado de inventario</h3>
          <p className="vendedor-subtitulo">
            Mostrando {listaFiltrada.length} de {productos.length} productos
          </p>
        </div>

        <label className="filtro-critico-label">
          <input
            type="checkbox"
            checked={soloCritico}
            onChange={(e) => setSoloCritico(e.target.checked)}
          />
          Mostrar solo stock crítico (≤ 10)
        </label>
      </div>

      <table className="tabla-admin">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {listaFiltrada.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.nombre}</td>
              <td>{producto.categoria}</td>
              <td>$ {Number(producto.precio || 0).toLocaleString("es-AR")}</td>
              <td>
                <StockBadge stock={producto.stock} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}