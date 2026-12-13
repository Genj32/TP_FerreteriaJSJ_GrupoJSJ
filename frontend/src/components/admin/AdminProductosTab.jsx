import { useState } from "react";
import { useProductos } from "../../context/ProductoContext";
import { Formulario } from "../productos/Formulario";
import { StockBadge } from "../ui/StockBadge";

export function AdminProductosTab() {
  const { productos, borrar, productoEditando, setProductoEditando } =
    useProductos();

  const [mostrarForm, setMostrarForm] = useState(false);
  const [soloCritico, setSoloCritico] = useState(false);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [error, setError] = useState("");

  const productosFiltrados = soloCritico
    ? productos.filter((p) => Number(p.stock) <= 10)
    : productos;

  async function manejarBorrar(id) {
    if (eliminandoId !== null) return;
    setEliminandoId(id);
    setError("");

    try {
      await borrar(id);
    } catch (err) {
      setError(err.message || "No se pudo eliminar el producto.");
    } finally {
      setEliminandoId(null);
    }
  }

  return (
    <>
      <div className="admin-acciones">
        <div className="admin-acciones-info">
          <p>{productosFiltrados.length} productos</p>
          <label className="filtro-critico-label">
            <input
              type="checkbox"
              checked={soloCritico}
              onChange={(e) => setSoloCritico(e.target.checked)}
            />
            Solo stock crítico
          </label>
        </div>

        <button
          onClick={() => {
            setProductoEditando(null);
            setMostrarForm(true);
          }}
        >
          Nuevo Producto
        </button>
      </div>

      {error && <p className="login-error">{error}</p>}

      {mostrarForm && (
        <Formulario
          key={productoEditando?.id ?? "nuevo"}
          onClose={() => setMostrarForm(false)}
        />
      )}

      <table className="tabla-admin">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productosFiltrados.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.nombre}</td>
              <td>{producto.categoria}</td>
              <td>$ {Number(producto.precio || 0).toLocaleString("es-AR")}</td>
              <td>
                <StockBadge stock={producto.stock} />
              </td>
              <td className="acciones-celda">
                <button
                  className="btn-icono"
                  disabled={eliminandoId === producto.id}
                  onClick={() => {
                    setProductoEditando(producto);
                    setMostrarForm(true);
                  }}
                >
                  ✏️
                </button>
                <button
                  className="btn-icono"
                  disabled={eliminandoId === producto.id}
                  onClick={() => manejarBorrar(producto.id)}
                >
                  {eliminandoId === producto.id ? "⏳" : "🗑️"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}