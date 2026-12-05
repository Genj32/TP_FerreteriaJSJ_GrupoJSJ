import { useState } from "react";
import { useProductos } from "../../context/ProductoContext";
import { usePedidos } from "../../context/PedidoContext";


export function VentaMostradorForm() {
  const { productos, recargarProductos } = useProductos();
  const { venderEnMostrador } = usePedidos();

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
      const id = parseInt(productoId, 10);
      const unidades = Number(cantidad);
      if (!id || !Number.isInteger(unidades) || unidades < 1) {
        setMensaje("Elegí un producto y una cantidad válida");
        return;
      }
      await venderEnMostrador(id, unidades);
      await recargarProductos();
      setMensaje("Venta realizada con éxito");
      setProductoId("");
      setCantidad(1);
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