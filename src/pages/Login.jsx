import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  async function manejarSubmit(e) {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      await iniciarSesion(correo, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Correo o contraseña incorrectos');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="container my-5" style={{ maxWidth: '420px' }}>
      <div className="card bg-dark text-white border-danger p-4">
        <h3 className="text-center text-danger fw-bold mb-3">
          Iniciar Sesión Usuario
        </h3>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={manejarSubmit}>
          <div className="mb-3">
            <label className="form-label">Correo electrónico</label>
            <input
              type="email"
              className="form-control bg-secondary text-white border-0"
              value={correo}
              onChange={function (e) { setCorreo(e.target.value); }}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control bg-secondary text-white border-0"
              value={password}
              onChange={function (e) { setPassword(e.target.value); }}
              required
            />
          </div>

          <button
            type="submit"
            disabled={cargando}
            className="btn btn-danger w-100 fw-bold mb-3"
          >
            {cargando ? 'Ingresando...' : 'Ingresar a la Tienda'}
          </button>
        </form>

        <div className="text-center">
          <Link to="/login-admin" className="text-warning small text-decoration-none">
            ¿Eres administrador? Ingresa aquí
          </Link>
        </div>
      </div>
    </div>
  );
}