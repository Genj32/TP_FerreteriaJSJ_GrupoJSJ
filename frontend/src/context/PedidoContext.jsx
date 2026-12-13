import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { apiFetch } from "../services/api";
import { useAuth } from "./AuthContext";

const PedidoContext = createContext(null);

function adaptarPedido(p) {
  return {
    ...p,
    total: Number(p.total),
    fecha: new Date(p.fecha).toLocaleString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }),
    items: p.items.map((i) => ({ ...i, id: i.producto_id, precio: Number(i.precio_unitario) })),
  };
}

export function PedidoProvider({ children }) {
  const [pedidos, setPedidos] = useState([]);
  const { usuario } = useAuth();
  const { pathname } = useLocation();

  const obtenerPedidosApi = useCallback(async (user) => {
    const veTodos = user.rol === "vendedor" || user.rol === "administrador";
    const data = await apiFetch(veTodos ? "/pedidos" : "/pedidos/mios");
    return data.map(adaptarPedido);
  }, []);

  const cargarPedidos = useCallback(async () => {
    if (!usuario) return;
    try {
      const lista = await obtenerPedidosApi(usuario);
      setPedidos(lista);
    } catch (error) {
      console.error("Error al cargar pedidos", error);
      setPedidos([]);
    }
  }, [usuario, obtenerPedidosApi]);

  useEffect(() => {
    if (!usuario) return;
    let activo = true;
    obtenerPedidosApi(usuario)
      .then((lista) => {
        if (activo) setPedidos(lista);
      })
      .catch((error) => {
        console.error("Error al cargar pedidos", error);
        if (activo) setPedidos([]);
      });
    return () => {
      activo = false;
    };
  }, [usuario, pathname, obtenerPedidosApi]);

  async function crearPedido(carrito) {
    await apiFetch("/pedidos", {
      method: "POST",
      body: JSON.stringify({
        items: carrito.map((item) => ({ productoId: item.id, cantidad: item.cantidad })),
      }),
    });
    await cargarPedidos();
  }

  async function cambiarEstado(id, nuevoEstado) {
    const accion = nuevoEstado === "confirmado" ? "confirmar" : "rechazar";
    await apiFetch(`/pedidos/${id}/${accion}`, { method: "PUT" });
    await cargarPedidos();
  }

  async function venderEnMostrador(productoId, cantidad) {
    const pedido = await apiFetch("/pedidos", {
      method: "POST",
      body: JSON.stringify({ items: [{ productoId, cantidad }] }),
    });
    try {
      await cambiarEstado(pedido.id, "confirmado");
    } catch (error) {
      await cambiarEstado(pedido.id, "rechazado");
      throw error;
    }
  }

  return (
    <PedidoContext.Provider
      value={{
        pedidos: usuario ? pedidos : [],
        crearPedido,
        cambiarEstado,
        venderEnMostrador,
      }}
    >
      {children}
    </PedidoContext.Provider>
  );
}

export function usePedidos() {
  return useContext(PedidoContext);
}