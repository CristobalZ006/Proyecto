import React, { createContext, useContext, useState, useEffect } from "react";
import { loginUsuario } from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(function () {
    const tokenGuardado = localStorage.getItem("token");
    const usuarioGuardado = localStorage.getItem("usuario");

    if (tokenGuardado && usuarioGuardado) {
      setToken(tokenGuardado);
      setUsuario(JSON.parse(usuarioGuardado));
    }
    setCargando(false);
  }, []);

  async function iniciarSesion(correo, password) {
    const respuesta = await loginUsuario(correo, password);
    const datosUsuario = {
      id: respuesta.id,
      nombre: respuesta.nombre,
      correo: respuesta.correo,
      rol: respuesta.rol,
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