export function CarritoItem({
  item,
  enviando,
  onDisminuir,
  onAumentar,
  onEliminar,
}) {
  const alcanzoTope = item.cantidad >= item.stock;
  const subtotal = Number(item.precio) * Number(item.cantidad);

  return (
    <div className="carrito-item">
      <div className="carrito-item-producto">
        <img
          src={item.imagen}
          alt={item.nombre}
          className="carrito-item-img"
        />
        <div className="carrito-item-info">
          <h3>{item.nombre}</h3>
          <p>$ {Number(item.precio).toLocaleString("es-AR")} c/u</p>
          <small>Stock disponible: {item.stock}</small>
        </div>
      </div>

      <div className="carrito-item-acciones">
        <div className="carrito-controles">
          <button
            className="btn-cant"
            onClick={() => onDisminuir(item.id)}
            disabled={enviando}
          >
            -
          </button>
          <span className="item-cantidad-num">{item.cantidad}</span>
          <button
            className="btn-cant"
            onClick={() => onAumentar(item.id)}
            disabled={enviando || alcanzoTope}
            title={alcanzoTope ? "Stock máximo alcanzado" : "Sumar unidad"}
          >
            +
          </button>
        </div>

        <p className="carrito-subtotal">$ {subtotal.toLocaleString("es-AR")}</p>

        <button
          className="btn-eliminar"
          onClick={() => onEliminar(item.id)}
          disabled={enviando}
          title="Quitar producto"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}