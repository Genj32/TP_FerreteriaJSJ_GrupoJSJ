import { useState, useEffect } from "react";
import { useProductos } from "../../context/ProductoContext";
import { CamposProducto } from "./CamposProducto";
import "./Formulario.css";

export function Formulario({ onClose }) {
  const { productos, crear, editar, productoEditando, setProductoEditando } =
    useProductos();

  const categoriasExistentes = Array.from(
    new Set([
      "Herramientas",
      "Construcción",
      "Pintura",
      "Sanitarios",
      ...productos.map((p) => p.categoria).filter(Boolean),
    ])
  );

  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("Herramientas");
  const [nuevaCategoria, setNuevaCategoria] = useState("");
  const [usandoNuevaCat, setUsandoNuevaCat] = useState(false);
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [imagen, setImagen] = useState("");
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    setNombre(productoEditando?.nombre || "");
    setCategoria(productoEditando?.categoria || "Herramientas");
    setUsandoNuevaCat(false);
    setNuevaCategoria("");
    setPrecio(productoEditando ? String(productoEditando.precio ?? "") : "");
    setStock(productoEditando ? String(productoEditando.stock ?? "") : "");
    setImagen(productoEditando?.imagen || "");
    setError("");
  }, [productoEditando]);

  function cerrarFormulario() {
    if (guardando) return;
    setProductoEditando(null);
    onClose();
  }

  async function manejarSubmit(e) {
    e.preventDefault();
    if (guardando) return;
    setError("");

    const nombreLimpio = nombre.trim();
    const categoriaFinal = usandoNuevaCat
      ? nuevaCategoria.trim()
      : categoria.trim();
    const precioNum = Number(precio);
    const stockNum = parseInt(stock, 10);

    if (!nombreLimpio || !categoriaFinal) {
      setError("Completá el nombre y la categoría del producto.");
      return;
    }
    if (Number.isNaN(precioNum) || precioNum <= 0) {
      setError("Ingresá un precio válido mayor a 0.");
      return;
    }
    if (Number.isNaN(stockNum) || stockNum < 0) {
      setError("Ingresá un stock válido (0 o mayor).");
      return;
    }

    const payload = {
      nombre: nombreLimpio,
      categoria: categoriaFinal,
      precio: precioNum,
      stock: stockNum,
      imagen: imagen.trim() || null,
    };

    setGuardando(true);
    try {
      if (productoEditando) {
        await editar(productoEditando.id, payload);
      } else {
        await crear(payload);
      }
      setProductoEditando(null);
      onClose();
    } catch (err) {
      setError(err.message || "Error al guardar el producto.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={cerrarFormulario}>
      <form
        className="modal-box formulario-producto"
        onSubmit={manejarSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>{productoEditando ? "Editar Producto" : "Nuevo Producto"}</h3>

        <CamposProducto
          nombre={nombre}
          setNombre={setNombre}
          categoria={categoria}
          setCategoria={setCategoria}
          nuevaCategoria={nuevaCategoria}
          setNuevaCategoria={setNuevaCategoria}
          usandoNuevaCat={usandoNuevaCat}
          setUsandoNuevaCat={setUsandoNuevaCat}
          categoriasExistentes={categoriasExistentes}
          precio={precio}
          setPrecio={setPrecio}
          stock={stock}
          setStock={setStock}
          imagen={imagen}
          setImagen={setImagen}
          guardando={guardando}
        />

        {error && <p className="login-error">{error}</p>}

        <div className="modal-acciones">
          <button
            type="button"
            className="btn-modal-secundario"
            onClick={cerrarFormulario}
            disabled={guardando}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn-modal-primario"
            disabled={guardando}
          >
            {guardando
              ? "Guardando..."
              : productoEditando
              ? "Guardar cambios"
              : "Crear producto"}
          </button>
        </div>
      </form>
    </div>
  );
}