import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import { CarritoItem } from "../components/carrito/CarritoItem";
import { CarritoResumen } from "../components/carrito/CarritoResumen";
import { useCarrito } from "../context/CarritoContext";
import { usePedidos } from "../context/PedidoContext";
import { useAuth } from "../context/AuthContext";
import "./Carrito.css";

export default function Carrito() {
  const {
    carrito,
    aumentarCantidad,
    disminuirCantidad,
    eliminarDelCarrito,
    vaciarCarrito,
    totalCarrito,
  } = useCarrito();
  const { crearPedido } = usePedidos();
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function manejarConfirmarCompra() {
    if (carrito.length === 0 || enviando) return;

    setEnviando(true);
    setError("");
    setMensaje("");

    try {
      await crearPedido(carrito, usuario?.nombre || "Cliente");
      vaciarCarrito();
      setMensaje("Pedido enviado. Un vendedor lo confirmará a la brevedad.");
    } catch (err) {
      setError(
        err.message || "No se pudo procesar el pedido. Intentá nuevamente."
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="contenedor-pagina">
      <Header titulo="Mi Carrito" />

      <main className="carrito-contenedor">
        {mensaje && <p className="carrito-mensaje">{mensaje}</p>}
        {error && <p className="carrito-error">{error}</p>}

        {carrito.length === 0 ? (
          <div className="carrito-vacio">
            <p>Tu carrito está vacío.</p>
            <button
              className="btn-volver"
              onClick={() => navigate("/catalogo")}
            >
              Volver al catálogo
            </button>
          </div>
        ) : (
          <>
            <div className="carrito-lista">
              {carrito.map((item) => (
                <CarritoItem
                  key={item.id}
                  item={item}
                  enviando={enviando}
                  onDisminuir={disminuirCantidad}
                  onAumentar={aumentarCantidad}
                  onEliminar={eliminarDelCarrito}
                />
              ))}
            </div>

            <CarritoResumen
              total={totalCarrito}
              enviando={enviando}
              onSeguirComprando={() => navigate("/catalogo")}
              onVaciar={vaciarCarrito}
              onConfirmar={manejarConfirmarCompra}
            />
          </>
        )}
      </main>
    </div>
  );
}