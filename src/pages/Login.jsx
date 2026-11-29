import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { registrarUsuario } from "../services/authService";

function esCorreoValido(correo) {
  const regex = /^[a-zA-Z0-9](?:[a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
  return regex.test(correo.trim());
}

export default function Login() {
  const [esRegistro, setEsRegistro] = useState(false);
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  async function manejarSubmit(e) {
    e.preventDefault();
    setError("");
    setMensaje("");

    if (!esCorreoValido(correo)) {
      setError("Ingresa un correo válido (ej. usuario@dominio.com). No se permiten formatos como .@... o x@x.x");
      return;
    }

    if (password.trim().length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres.");
      return;
    }

    try {
      if (esRegistro) {
        await registrarUsuario({ nombre, correo, password, rol: "CLIENTE" });
        setMensaje("Cuenta creada con éxito. Ahora inicia sesión.");
        setEsRegistro(false);
        setPassword("");
      } else {
        const user = await iniciarSesion(correo, password);
        if (user.rol === "ADMIN" || user.rol === "VENDEDOR") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }
    } catch (err) {
      setError(err.message || "Error al procesar la solicitud.");
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: "450px" }}>
      <div className="card bg-dark text-white border-danger shadow p-4">
        <h3 className="text-center text-danger fw-bold mb-4">
          {esRegistro ? "CREAR CUENTA" : "INICIAR SESIÓN"}
        </h3>

        {error && <div className="alert alert-danger py-2">{error}</div>}
        {mensaje && <div className="alert alert-success py-2">{mensaje}</div>}

        <form onSubmit={manejarSubmit}>
          {esRegistro && (
            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                className="form-control bg-secondary text-white border-0"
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
              value={correo}
              onChange={function (e) { setCorreo(e.target.value); }}
              placeholder="usuario@dominio.com"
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

          <button type="submit" className="btn btn-danger w-100 fw-bold mb-3">
            {esRegistro ? "Registrarse" : "Entrar"}
          </button>
        </form>

        <button
          type="button"
          className="btn btn-link text-light text-decoration-none w-100"
          onClick={function () {
            setEsRegistro(!esRegistro);
            setError("");
            setMensaje("");
          }}
        >
          {esRegistro
            ? "¿Ya tienes cuenta? Inicia sesión aquí"
            : "¿No tienes cuenta? Regístrate aquí"}
        </button>
      </div>
    </div>
  );
}