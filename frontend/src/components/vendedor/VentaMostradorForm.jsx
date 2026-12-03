import { useState } from "react";
import { useProductos } from "../../context/ProductoContext";

export function VentaMostradorForm() {
  const { productos, vender } = useProductos();

  const [productoId, setProductoId] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState("");
  const [vendiendo, setVendiendo] = useState(false);

  async function manejarVenta(e) {
    e.preventDefault();
    if (vendiendo) return;

    setVendiendo(true);
    setMensaje("");

    try {
      const ok = await vender(parseInt(productoId, 10), parseInt(cantidad, 10));
      if (ok) {
        setMensaje("Venta realizada con éxito");
        setProductoId("");
        setCantidad(1);
      } else {
        setMensaje("Error: cantidad inválida o stock insuficiente");
      }
    } catch (err) {
      setMensaje(err.message || "Error al registrar la venta");
    } finally {
      setVendiendo(false);
    }
  }

  return (
    <section className="vendedor-seccion">
      <h3>Registrar venta en mostrador</h3>
      <form onSubmit={manejarVenta} className="vendedor-form">
        <div className="vendedor-campo">
          <label htmlFor="producto">Producto</label>
          <select
            id="producto"
            value={productoId}
            onChange={(e) => setProductoId(e.target.value)}
            disabled={vendiendo}
          >
            <option value="">Elegí un producto</option>
            {productos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre} (stock: {p.stock})
              </option>
            ))}
          </select>
        </div>

        <div className="vendedor-campo">
          <label htmlFor="cantidad">Cantidad</label>
          <input
            id="cantidad"
            type="number"
            min="1"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
            disabled={vendiendo}
          />
        </div>

        <button type="submit" className="btn-vender" disabled={vendiendo}>
          {vendiendo ? "Registrando..." : "Registrar venta"}
        </button>
      </form>
      {mensaje && <p className="vendedor-feedback">{mensaje}</p>}
    </section>
  );
}