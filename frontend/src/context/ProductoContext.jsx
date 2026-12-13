import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { apiFetch } from "../services/api";

const ProductoContext = createContext(null);

export function ProductoProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const recargarProductos = useCallback(async () => {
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
    let activo = true;
    apiFetch("/productos")
      .then((data) => {
        if (activo) {
          setProductos(Array.isArray(data) ? data : []);
          setError("");
        }
      })
      .catch((err) => {
        if (activo) setError(err.message || "Error al cargar los productos");
      })
      .finally(() => {
        if (activo) setCargando(false);
      });
    return () => {
      activo = false;
    };
  }, []);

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

  return (
    <ProductoContext.Provider
      value={{
        productos,
        cargando,
        error,
        recargarProductos,
        crear,
        borrar,
        editar,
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