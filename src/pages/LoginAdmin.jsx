import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginAdmin() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const { iniciarSesion, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  async function manejarSubmit(e) {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      const user = await iniciarSesion(correo, password);
      const tienePermisoAdmin =
        user.rol === 'ADMIN' || user.rol === 'VENDEDOR';

      if (tienePermisoAdmin) {
        navigate('/admin');
      } else {
        cerrarSesion();
        setError('Acceso denegado: esta cuenta no tiene rol de Administrador.');
      }
    } catch (err) {
      setError(err.message || 'Credenciales de administrador incorrectas');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="container d-flex flex-column justify-content-center align-items-center min-vh-100">
      <div
        className="card bg-dark text-white border-warning shadow-lg p-4 w-100"
        style={{ maxWidth: '420px' }}
      >
        <div className="text-center mb-4">
          <span className="badge bg-warning text-dark fw-bold px-3 py-2 mb-2">
            ÁREA RESTRINGIDA
          </span>
          <h3 className="text-warning fw-bold mb-1">Portal Administrador</h3>
          <p className="text-secondary small mb-0">
            Ingresa tus credenciales de gestión de inventario
          </p>
        </div>

        {error && (
          <div className="alert alert-danger py-2 text-center small">
            {error}
          </div>
        )}

        <form onSubmit={manejarSubmit}>
          <div className="mb-3">
            <label className="form-label text-light">Correo corporativo</label>
            <input
              type="email"
              className="form-control bg-secondary text-white border-0"
              placeholder="admin@valospark.cl"
              value={correo}
              onChange={function (e) { setCorreo(e.target.value); }}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label text-light">Contraseña</label>
            <input
              type="password"
              className="form-control bg-secondary text-white border-0"
              placeholder="••••••••"
              value={password}
              onChange={function (e) { setPassword(e.target.value); }}
              required
            />
          </div>

          <button
            type="submit"
            disabled={cargando}
            className="btn btn-warning text-dark w-100 fw-bold py-2 mb-3"
          >
            {cargando ? 'Verificando permisos...' : 'Ingresar al Panel Admin'}
          </button>
        </form>

        <div className="text-center border-top border-secondary pt-3">
          <Link to="/" className="text-secondary text-decoration-none small">
            ← Volver a la tienda pública
          </Link>
        </div>
      </div>
    </div>
  );
}