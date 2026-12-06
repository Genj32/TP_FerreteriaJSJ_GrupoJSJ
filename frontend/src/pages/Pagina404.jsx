import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Inicio.css";

export default function Pagina404() {
  const { usuario } = useAuth();

  return (
    <div className="inicio-page">
      <div className="inicio-card">
        <img src="/img/logo.png" alt="Ferretería JSJ" className="inicio-logo" />
        <span className="inicio-rol">Error 404</span>
        <h1>Página no encontrada</h1>
        <p>La ruta a la que intentaste ingresar no existe o fue movida.</p>

        <div className="inicio-acciones">
          <Link to="/" className="btn-inicio-primario">
            {usuario ? "Volver al inicio" : "Ir al login"}
          </Link>
        </div>
      </div>
    </div>
  );
}