import { apiFetch } from "./api";

export async function obtenerBoletas() {
  return await apiFetch("/boletas");
}

export async function obtenerBoletaPorId(id) {
  return await apiFetch(`/boletas/${id}`);
}

export async function crearBoleta(boleta) {
  return await apiFetch("/boletas", {
    method: "POST",
    body: JSON.stringify(boleta),
  });
}