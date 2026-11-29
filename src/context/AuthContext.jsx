import React, { createContext, useContext, useState, useEffect } from "react";
import { loginUsuario } from "../services/authService";

const AuthContext = createContext();

function normalizarRol(rolBruto) {
  if (!rolBruto) return "CLIENTE";
  const limpio = String(rolBruto).toUpperCase().replace("ROLE_", "").trim();
  return limpio || "CLIENTE";
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(function () {
    try {
      const tokenGuardado = localStorage.getItem("token");
      const usuarioGuardado = localStorage.getItem("usuario");

      if (tokenGuardado && usuarioGuardado && usuarioGuardado !== "undefined") {
        const parsed = JSON.parse(usuarioGuardado);
        parsed.rol = normalizarRol(parsed.rol);
        setToken(tokenGuardado);
        setUsuario(parsed);
      }
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
    } finally {
      setCargando(false);
    }
  }, []);

  async function iniciarSesion(correo, password) {
    const respuesta = await loginUsuario(correo, password);
    const rolDetectado = respuesta.rol || respuesta.usuario?.rol || respuesta.role;
    const datosUsuario = {
      id: respuesta.id || respuesta.usuario?.id,
      nombre: respuesta.nombre || respuesta.usuario?.nombre || correo,
      correo: respuesta.correo || respuesta.usuario?.correo || correo,
      rol: normalizarRol(rolDetectado),
    };

    localStorage.setItem("token", respuesta.token);
    localStorage.setItem("usuario", JSON.stringify(datosUsuario));

    setToken(respuesta.token);
    setUsuario(datosUsuario);
    return datosUsuario;
  }

  function cerrarSesion() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setToken(null);
    setUsuario(null);
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        token,
        cargando,
        estaAutenticado: Boolean(token),
        iniciarSesion,
        cerrarSesion,
      }}
    >
      {!cargando && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
