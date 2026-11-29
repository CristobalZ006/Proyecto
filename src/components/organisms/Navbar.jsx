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

  const esAdmin = usuario?.rol === 'ADMIN' || usuario?.rol === 'VENDEDOR';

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
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-2">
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
          </ul>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <Link to="/carrito" className="btn btn-outline-light btn-sm fw-bold px-3">
              🛒 Carrito
              {cantidadItems > 0 && (
                <span className="badge bg-danger ms-2">{cantidadItems}</span>
              )}
            </Link>

            {estaAutenticado ? (
              <>
                {esAdmin && (
                  <Link to="/admin" className="btn btn-warning btn-sm fw-bold text-dark px-3">
                    ⚙️ Panel Admin
                  </Link>
                )}
                <span className="text-light small px-2">
                  👤 {usuario?.nombre}
                </span>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm fw-bold px-3"
                  onClick={manejarLogout}
                >
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-danger btn-sm fw-bold px-3">
                  Usuario
                </Link>
                <Link to="/login-admin" className="btn btn-warning btn-sm fw-bold text-dark px-3">
                  ⚙️ Admin
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}