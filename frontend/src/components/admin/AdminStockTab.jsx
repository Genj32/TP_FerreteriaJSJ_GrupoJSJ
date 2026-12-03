import { useProductos } from "../../context/ProductoContext";
import { StockBadge } from "../ui/StockBadge";

export function AdminStockTab() {
  const { productos } = useProductos();
  const criticos = productos.filter((p) => Number(p.stock) <= 10);

  return (
    <>
      <div className="admin-acciones">
        <p>{criticos.length} productos con stock crítico</p>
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
          {criticos.map((producto) => (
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
    </>
  );
}