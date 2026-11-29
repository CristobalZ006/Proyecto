import { apiFetch } from "./api";

export async function loginUsuario(correo, password) {
  return await apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ correo, password }),
  });
}

export async function registrarUsuario(datosUsuario) {
  return await apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(datosUsuario),
  });
}