import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { apiFetch } from "../services/api";

const ProductoContext = createContext(null);

export function ProductoProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarProductos = useCallback(async () => {
    setCargando(true);
    setError("");
    try {
      const data = await apiFetch("/productos");
      setProductos(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Error al cargar los productos");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  async function crear(productoNuevo) {
    const creado = await apiFetch("/productos", {
      method: "POST",
      body: JSON.stringify(productoNuevo),
    });
    setProductos((prev) => [...prev, creado]);
    return creado;
  }

  async function borrar(id) {
    await apiFetch(`/productos/${id}`, {
      method: "DELETE",
    });
    setProductos((prev) => prev.filter((p) => p.id !== id));
    if (productoEditando?.id === id) {
      setProductoEditando(null);
    }
  }

  async function editar(id, productoActualizado) {
    const actualizado = await apiFetch(`/productos/${id}`, {
      method: "PUT",
      body: JSON.stringify(productoActualizado),
    });
    setProductos((prev) =>
      prev.map((p) => (p.id === id ? actualizado : p))
    );
    setProductoEditando(null);
    return actualizado;
  }

  async function vender(id, cantidad) {
    const producto = productos.find((p) => p.id === id);
    if (!producto || cantidad < 1 || cantidad > producto.stock) {
      return false;
    }

    const actualizado = await apiFetch(`/productos/${id}`, {
      method: "PUT",
      body: JSON.stringify({
        nombre: producto.nombre,
        categoria: producto.categoria,
        precio: Number(producto.precio),
        stock: Number(producto.stock) - cantidad,
        imagen: producto.imagen || null,
      }),
    });

    setProductos((prev) =>
      prev.map((p) => (p.id === id ? actualizado : p))
    );
    return true;
  }

  async function venderCarrito(items) {
    const hayStock = items.every((item) => {
      const producto = productos.find((p) => p.id === item.id);
      return producto && item.cantidad <= producto.stock;
    });

    if (!hayStock) {
      return false;
    }

    for (const item of items) {
      const producto = productos.find((p) => p.id === item.id);
      await apiFetch(`/productos/${item.id}`, {
        method: "PUT",
        body: JSON.stringify({
          nombre: producto.nombre,
          categoria: producto.categoria,
          precio: Number(producto.precio),
          stock: Number(producto.stock) - item.cantidad,
          imagen: producto.imagen || null,
        }),
      });
    }

    await cargarProductos();
    return true;
  }

  return (
    <ProductoContext.Provider
      value={{
        productos,
        cargando,
        error,
        recargarProductos: cargarProductos,
        crear,
        borrar,
        editar,
        vender,
        venderCarrito,
        productoEditando,
        setProductoEditando,
      }}
    >
      {children}
    </ProductoContext.Provider>
  );
}

export function useProductos() {
  return useContext(ProductoContext);
}