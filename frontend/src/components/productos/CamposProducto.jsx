export function CamposProducto({
  datos,
  categorias,
  guardando,
  onCampoChange,
  onCategoriaChange,
}) {
  return (
    <>
      <label htmlFor="prod-nombre">Nombre</label>
      <input
        id="prod-nombre"
        type="text"
        placeholder="Ej: Llave Francesa 10 pulgadas"
        value={datos.nombre}
        onChange={(e) => onCampoChange("nombre", e.target.value)}
        disabled={guardando}
        autoFocus
      />

      <label htmlFor="prod-categoria">Categoría</label>
      <select
        id="prod-categoria"
        value={datos.usandoNuevaCat ? "__nueva__" : datos.categoria}
        disabled={guardando}
        onChange={(e) => onCategoriaChange(e.target.value)}
      >
        {categorias.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
        <option value="__nueva__">+ Nueva categoría...</option>
      </select>

      {datos.usandoNuevaCat && (
        <input
          type="text"
          placeholder="Nombre de la nueva categoría"
          value={datos.nuevaCategoria}
          onChange={(e) => onCampoChange("nuevaCategoria", e.target.value)}
          disabled={guardando}
        />
      )}

      <label htmlFor="prod-precio">Precio ($)</label>
      <input
        id="prod-precio"
        type="number"
        min="1"
        step="any"
        placeholder="Ej: 15000"
        value={datos.precio}
        onChange={(e) => onCampoChange("precio", e.target.value)}
        disabled={guardando}
      />

      <label htmlFor="prod-stock">Stock</label>
      <input
        id="prod-stock"
        type="number"
        min="0"
        placeholder="Ej: 20"
        value={datos.stock}
        onChange={(e) => onCampoChange("stock", e.target.value)}
        disabled={guardando}
      />

      <label htmlFor="prod-imagen">Ruta de imagen (opcional)</label>
      <input
        id="prod-imagen"
        type="text"
        placeholder="/img/productos/ejemplo.png"
        value={datos.imagen}
        onChange={(e) => onCampoChange("imagen", e.target.value)}
        disabled={guardando}
      />
    </>
  );
}