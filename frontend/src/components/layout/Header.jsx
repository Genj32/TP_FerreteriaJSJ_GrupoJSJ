import { Link } from "react-router-dom"
import { useAuth } from '../../context/AuthContext';
import { useCarrito } from '../../context/CarritoContext';
import "./Header.css";

export default function Header({ titulo }) {
    const { usuario, logout } = useAuth();
    const { totalItems, limpiarCarrito } = useCarrito();

        function cerrarSesion() {
        limpiarCarrito();
        logout();
    }
    return (
        <header className="header-main">
            <div className="header-izq">
                <img src="/img/logo.png" alt="Ferretería JSJ" className="logo-jsj-img" />
                <h2 className="header-titulo">{titulo}</h2>
            </div>
            <div className="header-der">
               {usuario?.rol === "cliente" && (
          <>
             <Link to="/mis-pedidos" className="header-item" style={{ textDecoration: 'none' }}>
            📦 Mis pedidos
                </Link>
             <Link to="/carrito" className="header-item" style={{ textDecoration: 'none' }}>
            🛒 Carrito ({totalItems})
               </Link>
          </>
)}
                <span className="header-item">{usuario?.nombre}</span>
                <button className="btn-logout" onClick={cerrarSesion}>Salir</button>
                
            </div>
        </header>
    );
}                                 