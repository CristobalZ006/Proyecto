import { apiFetch } from "./api";

export async function obtenerProductos() {
  return await apiFetch("/productos");
}

export async function obtenerProductoPorId(id) {
  return await apiFetch(`/productos/${id}`);
}

export async function crearProducto(producto) {
  return await apiFetch("/productos", {
    method: "POST",
    body: JSON.stringify(producto),
  });
}

export async function actualizarProducto(id, producto) {
  return await apiFetch(`/productos/${id}`, {
    method: "PUT",
    body: JSON.stringify(producto),
  });
}

export async function eliminarProducto(id) {
  return await apiFetch(`/productos/${id}`, {
    method: "DELETE",
  });
}

export async function obtenerCategorias() {
  return await apiFetch("/categorias");
}