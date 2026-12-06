export function CarritoResumen({
  total,
  enviando,
  onSeguirComprando,
  onVaciar,
  onConfirmar,
}) {
  return (
    <div className="carrito-resumen">
      <h3>Total: $ {total.toLocaleString("es-AR")}</h3>
      <div className="carrito-resumen-acciones">
        <button
          className="btn-volver-outline"
          onClick={onSeguirComprando}
          disabled={enviando}
        >
          Seguir comprando
        </button>
        <button
          className="btn-vaciar"
          onClick={onVaciar}
          disabled={enviando}
        >
          Vaciar carrito
        </button>
        <button
          className="btn-confirmar-compra"
          onClick={onConfirmar}
          disabled={enviando}
        >
          {enviando ? "Procesando..." : "Confirmar pedido"}
        </button>
      </div>
    </div>
  );
}