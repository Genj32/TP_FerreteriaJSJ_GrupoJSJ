import { useState } from "react";
import { useProductos } from "../context/ProductoContext";

const CATEGORIAS_BASE = ["Herramientas", "Construcción", "Pintura", "Sanitarios"];

export function useFormularioProducto(onClose) {
  const { productos, crear, editar, productoEditando, setProductoEditando } =
    useProductos();

  const categorias = Array.from(
    new Set([
      ...CATEGORIAS_BASE,
      ...productos.map((p) => p.categoria).filter(Boolean),
    ])
  );

  const [datos, setDatos] = useState(() => ({
    nombre: productoEditando?.nombre || "",
    categoria: productoEditando?.categoria || "Herramientas",
    nuevaCategoria: "",
    usandoNuevaCat: false,
    precio: productoEditando ? String(productoEditando.precio ?? "") : "",
    stock: productoEditando ? String(productoEditando.stock ?? "") : "",
    imagen: productoEditando?.imagen || "",
  }));
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  function actualizarCampo(campo, valor) {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
  }

  function cambiarCategoria(valor) {
    if (valor === "__nueva__") {
      setDatos((prev) => ({ ...prev, usandoNuevaCat: true }));
    } else {
      setDatos((prev) => ({
        ...prev,
        usandoNuevaCat: false,
        categoria: valor,
      }));
    }
  }

  function cerrarFormulario() {
    if (guardando) return;
    setProductoEditando(null);
    onClose();
  }

  async function manejarSubmit(e) {
    e.preventDefault();
    if (guardando) return;
    setError("");

    const nombreLimpio = datos.nombre.trim();
    const categoriaFinal = datos.usandoNuevaCat
      ? datos.nuevaCategoria.trim()
      : datos.categoria.trim();
    const precioNum = Number(datos.precio);
    const stockNum = parseInt(datos.stock, 10);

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
      imagen: datos.imagen.trim() || null,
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

  return {
    esEdicion: Boolean(productoEditando),
    datos,
    categorias,
    error,
    guardando,
    actualizarCampo,
    cambiarCategoria,
    cerrarFormulario,
    manejarSubmit,
  };
}