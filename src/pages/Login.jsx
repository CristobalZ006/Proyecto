import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { registrarUsuario } from '../services/authService';

export default function Login() {
  const [modoRegistro, setModoRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  async function manejarSubmit(e) {
    e.preventDefault();
    setError('');
    setMensaje('');
    setCargando(true);

    try {
      if (modoRegistro) {
        await registrarUsuario({
          nombre: nombre,
          correo: correo,
          password: password,
          rol: 'CLIENTE',
        });
        await iniciarSesion(correo, password);
        navigate('/');
      } else {
        await iniciarSesion(correo, password);
        navigate('/');
      }
    } catch (err) {
      setError(
        err.message ||
          (modoRegistro
            ? 'No se pudo crear la cuenta. Verifica los datos.'
            : 'Correo o contraseña incorrectos')
      );
    } finally {
      setCargando(false);
    }
  }

  function alternarModo() {
    setModoRegistro(!modoRegistro);
    setError('');
    setMensaje('');
  }

  return (
    <div className="container my-5" style={{ maxWidth: '420px' }}>
      <div className="card bg-dark text-white border-danger p-4">
        <h3 className="text-center text-danger fw-bold mb-3">
          {modoRegistro ? 'Crear Cuenta Usuario' : 'Iniciar Sesión Usuario'}
        </h3>

        {error && <div className="alert alert-danger py-2">{error}</div>}
        {mensaje && <div className="alert alert-success py-2">{mensaje}</div>}

        <form onSubmit={manejarSubmit}>
          {modoRegistro && (
            <div className="mb-3">
              <label className="form-label">Nombre de usuario</label>
              <input
                type="text"
                className="form-control bg-secondary text-white border-0"
                placeholder="Ej. JettMain"
                value={nombre}
                onChange={function (e) { setNombre(e.target.value); }}
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Correo electrónico</label>
            <input
              type="email"
              className="form-control bg-secondary text-white border-0"
              placeholder="usuario@correo.com"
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
              placeholder="••••••••"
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
            {cargando
              ? 'Procesando...'
              : modoRegistro
              ? 'Registrarme y Entrar'
              : 'Ingresar a la Tienda'}
          </button>
        </form>

        <div className="text-center mb-3">
          <button
            type="button"
            className="btn btn-outline-light btn-sm w-100"
            onClick={alternarModo}
          >
            {modoRegistro
              ? '¿Ya tienes cuenta? Inicia sesión aquí'
              : '¿No tienes cuenta? Crear usuario nuevo'}
          </button>
        </div>

        <div className="text-center border-top border-secondary pt-2">
          <Link to="/login-admin" className="text-warning small text-decoration-none">
            ¿Eres administrador? Ingresa aquí
          </Link>
        </div>
      </div>
    </div>
  );
}