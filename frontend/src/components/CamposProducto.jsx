export function CamposProducto({
  nombre,
  setNombre,
  categoria,
  setCategoria,
  nuevaCategoria,
  setNuevaCategoria,
  usandoNuevaCat,
  setUsandoNuevaCat,
  categoriasExistentes,
  precio,
  setPrecio,
  stock,
  setStock,
  imagen,
  setImagen,
  guardando,
}) {
  return (
    <>
      <label htmlFor="prod-nombre">Nombre</label>
      <input
        id="prod-nombre"
        type="text"
        placeholder="Ej: Llave Francesa 10 pulgadas"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        disabled={guardando}
        autoFocus
      />

      <label htmlFor="prod-categoria">Categoría</label>
      <select
        id="prod-categoria"
        value={usandoNuevaCat ? "__nueva__" : categoria}
        disabled={guardando}
        onChange={(e) => {
          if (e.target.value === "__nueva__") {
            setUsandoNuevaCat(true);
          } else {
            setUsandoNuevaCat(false);
            setCategoria(e.target.value);
          }
        }}
      >
        {categoriasExistentes.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
        <option value="__nueva__">+ Nueva categoría...</option>
      </select>

      {usandoNuevaCat && (
        <input
          type="text"
          placeholder="Nombre de la nueva categoría"
          value={nuevaCategoria}
          onChange={(e) => setNuevaCategoria(e.target.value)}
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
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        disabled={guardando}
      />

      <label htmlFor="prod-stock">Stock</label>
      <input
        id="prod-stock"
        type="number"
        min="0"
        placeholder="Ej: 20"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        disabled={guardando}
      />

      <label htmlFor="prod-imagen">Ruta de imagen (opcional)</label>
      <input
        id="prod-imagen"
        type="text"
        placeholder="/img/productos/ejemplo.png"
        value={imagen}
        onChange={(e) => setImagen(e.target.value)}
        disabled={guardando}
      />
    </>
  );
}