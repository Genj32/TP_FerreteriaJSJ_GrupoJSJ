import { useFormularioProducto } from "../../hooks/useFormularioProducto";
import { CamposProducto } from "./CamposProducto";
import "./Formulario.css";

export function Formulario({ onClose }) {
  const {
    esEdicion,
    datos,
    categorias,
    error,
    guardando,
    actualizarCampo,
    cambiarCategoria,
    cerrarFormulario,
    manejarSubmit,
  } = useFormularioProducto(onClose);

  return (
    <div className="modal-overlay" onClick={cerrarFormulario}>
      <form
        className="modal-box formulario-producto"
        onSubmit={manejarSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>{esEdicion ? "Editar Producto" : "Nuevo Producto"}</h3>

        <CamposProducto
          datos={datos}
          categorias={categorias}
          guardando={guardando}
          onCampoChange={actualizarCampo}
          onCategoriaChange={cambiarCategoria}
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
              : esEdicion
              ? "Guardar cambios"
              : "Crear producto"}
          </button>
        </div>
      </form>
    </div>
  );
}