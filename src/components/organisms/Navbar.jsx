import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar({ cantidadItems = 0 }) {
  const { usuario, estaAutenticado, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  function manejarLogout() {
    cerrarSesion();
    navigate('/');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary sticky-top py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold text-danger fs-3" to="/">
          ValoSpark
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarValoSpark"
          aria-controls="navbarValoSpark"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarValoSpark">
          <ul className="navbar-nav ms-auto align-items-center gap-3">
            {/* Navegación del catálogo */}
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Inicio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/vandal">Vandal</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/phantom">Phantom</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/operator">Operator</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/packs">Packs</NavLink>
            </li>

            {/* Botón Carrito (separado) */}
            <li className="nav-item">
              <Link to="/carrito" className="btn btn-outline-light btn-sm fw-bold px-3">
                🛒 Carrito
                {cantidadItems > 0 && (
                  <span className="badge bg-danger ms-2">{cantidadItems}</span>
                )}
              </Link>
            </li>

            {/* Botón Iniciar Sesión / Usuario activo (separado) */}
            <li className="nav-item">
              {estaAutenticado ? (
                <div className="d-flex align-items-center gap-2">
                  <span className="text-light small">
                    👤 {usuario?.nombre || 'Usuario'}
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm fw-bold"
                    onClick={manejarLogout}
                  >
                    Salir
                  </button>
                </div>
              ) : (
                <Link to="/login" className="btn btn-danger btn-sm fw-bold px-3">
                  Iniciar Sesión
                </Link>
              )}
            </li>

            {/* Botón Admin (separado al final; si no hay sesión te lleva al login) */}
            {(!estaAutenticado || usuario?.rol === 'ADMIN' || usuario?.rol === 'VENDEDOR') && (
              <li className="nav-item">
                <Link to="/admin" className="btn btn-warning btn-sm fw-bold text-dark px-3">
                  ⚙️ Admin
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}