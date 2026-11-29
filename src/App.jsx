import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import NotFound from './pages/NotFound';
import Navbar from './components/organisms/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import Inicio from './pages/Inicio';
import Vandal from './pages/Vandal';
import Phantom from './pages/Phantom';
import Operator from './pages/Operator';
import Packs from './pages/Packs';
import Carrito from './pages/Carrito';
import Admin from './pages/Admin';
import Login from './pages/Login';
import {
  obtenerProductos,
  obtenerCategorias,
  crearProducto,
  eliminarProducto,
} from './services/productoService';
import './styles/estilos.css';

const INVENTARIO_INICIAL = [
  { id: 1, nombre: 'Vandal Reaver', precio: 1500, categoria: 'Vandal', imagen: 'https://wiki.playvalorant.com/en-us/images/Reaver_Vandal.png?85da5' },
  { id: 2, nombre: 'Vandal Prime', precio: 1500, categoria: 'Vandal', imagen: 'https://wiki.playvalorant.com/en-us/images/Prime_Vandal.png?ef041' },
  { id: 3, nombre: 'Vandal Primordium', precio: 1900, categoria: 'Vandal', imagen: 'https://wiki.playvalorant.com/en-us/images/Primordium_Vandal.png?10908' },
  { id: 4, nombre: 'Vandal Glitchpop', precio: 2000, categoria: 'Vandal', imagen: 'https://wiki.playvalorant.com/en-us/images/Glitchpop_Vandal.png?b4c47' },
  { id: 5, nombre: 'Phantom Recon', precio: 1775, categoria: 'Phantom', imagen: 'https://wiki.playvalorant.com/en-us/images/Recon_Phantom.png' },
  { id: 6, nombre: 'Phantom Protocol 781-A', precio: 2175, categoria: 'Phantom', imagen: 'https://wiki.playvalorant.com/en-us/images/Protocol_781-A_Phantom.png' },
  { id: 7, nombre: 'Operator Araxys', precio: 2175, categoria: 'Operator', imagen: 'https://wiki.playvalorant.com/en-us/images/Araxys_Operator_Silver.png?b216c' },
  { id: 8, nombre: 'Operator Reaver', precio: 1775, categoria: 'Operator', imagen: 'https://wiki.playvalorant.com/en-us/images/Reaver_Operator_White.png?d838c' },
  { id: 9, nombre: 'Pack Kuronami 2.0', precio: 9500, categoria: 'Packs', imagen: 'https://wiki.playvalorant.com/en-us/images/thumb/Bundle_Kuronami_V26.png/1024px-Bundle_Kuronami_V26.png?a0caa' },
  { id: 10, nombre: 'Pack Recon', precio: 6000, categoria: 'Packs', imagen: 'https://wiki.playvalorant.com/en-us/images/thumb/Bundle_Recon.png/1024px-Bundle_Recon.png' },
];

const MAPA_CATEGORIAS_POR_ID = {
  1: 'Vandal',
  2: 'Phantom',
  3: 'Operator',
  4: 'Packs',
};

const MAPA_ID_POR_CATEGORIA = {
  Vandal: 1,
  Phantom: 2,
  Operator: 3,
  Packs: 4,
};

export default function App() {
  const [carrito, setCarrito] = useState([]);
  const [inventario, setInventario] = useState(INVENTARIO_INICIAL);
  const [categoriasApi, setCategoriasApi] = useState([]);

  function normalizarProducto(item, listaCategorias = categoriasApi) {
    const catObj = listaCategorias.find(function (c) {
      return c.id === item.categoriaId;
    });
    const nombreCategoria =
      catObj?.nombre || MAPA_CATEGORIAS_POR_ID[item.categoriaId] || item.categoria || '';

    return {
      ...item,
      categoria: nombreCategoria,
    };
  }

  async function cargarDatosBackend() {
    try {
      const [productosData, categoriasData] = await Promise.all([
        obtenerProductos(),
        obtenerCategorias().catch(function () { return []; }),
      ]);

      const cats = Array.isArray(categoriasData) ? categoriasData : [];
      setCategoriasApi(cats);

      if (Array.isArray(productosData) && productosData.length > 0) {
        setInventario(
          productosData.map(function (p) {
            return normalizarProducto(p, cats);
          })
        );
      }
    } catch {
      // Mantiene INVENTARIO_INICIAL si el backend aún no responde
    }
  }

  useEffect(function () {
    cargarDatosBackend();
  }, []);

  function agregarAlCarrito(producto) {
    setCarrito(function (prev) { return [...prev, producto]; });
    alert(`¡${producto.nombre} se agregó al carrito!`);
  }

  function eliminarDelCarrito(indexEliminar) {
    setCarrito(carrito.filter(function (_, index) { return index !== indexEliminar; }));
  }

  function vaciarCarrito() {
    setCarrito([]);
  }

  async function agregarProductoInventario(nuevoProducto) {
    try {
      const catEncontrada = categoriasApi.find(function (c) {
        return c.nombre?.toLowerCase() === nuevoProducto.categoria?.toLowerCase();
      });

      const categoriaId = catEncontrada
        ? catEncontrada.id
        : MAPA_ID_POR_CATEGORIA[nuevoProducto.categoria] || 1;

      const payload = {
        nombre: nuevoProducto.nombre,
        precio: Number(nuevoProducto.precio),
        imagen: nuevoProducto.imagen,
        categoriaId: categoriaId,
      };

      const guardado = await crearProducto(payload);
      setInventario(function (prev) {
        return [...prev, normalizarProducto(guardado)];
      });
    } catch (error) {
      alert('Error al guardar en backend: ' + error.message);
      throw error;
    }
  }

  async function eliminarProductoInventario(idEliminar) {
    try {
      await eliminarProducto(idEliminar);
      setInventario(function (prev) {
        return prev.filter(function (item) { return item.id !== idEliminar; });
      });
    } catch (error) {
      alert('Error al eliminar en backend: ' + error.message);
      throw error;
    }
  }

  return (
    <div className="text-white min-vh-100">
      <Navbar cantidadItems={carrito.length} />
      <Routes>
        <Route path="/" element={<Inicio onAgregar={agregarAlCarrito} />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/vandal"
          element={
            <Vandal
              productos={inventario.filter(function (item) { return item.categoria === 'Vandal'; })}
              onAgregar={agregarAlCarrito}
            />
          }
        />
        <Route
          path="/phantom"
          element={
            <Phantom
              productos={inventario.filter(function (item) { return item.categoria === 'Phantom'; })}
              onAgregar={agregarAlCarrito}
            />
          }
        />
        <Route
          path="/operator"
          element={
            <Operator
              productos={inventario.filter(function (item) { return item.categoria === 'Operator'; })}
              onAgregar={agregarAlCarrito}
            />
          }
        />
        <Route
          path="/packs"
          element={
            <Packs
              productos={inventario.filter(function (item) { return item.categoria === 'Packs'; })}
              onAgregar={agregarAlCarrito}
            />
          }
        />

        <Route
          path="/carrito"
          element={
            <Carrito
              items={carrito}
              onEliminar={eliminarDelCarrito}
              onVaciar={vaciarCarrito}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute rolesPermitidos={['ADMIN', 'VENDEDOR']}>
              <Admin
                productos={inventario}
                onAgregarProducto={agregarProductoInventario}
                onEliminarProducto={eliminarProductoInventario}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/carrito"
          element={
            <Carrito
              items={carrito}
              onEliminar={eliminarDelCarrito}
              onVaciar={vaciarCarrito}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute rolesPermitidos={['ADMIN', 'VENDEDOR']}>
              <Admin
                productos={inventario}
                onAgregarProducto={agregarProductoInventario}
                onEliminarProducto={eliminarProductoInventario}
              />
            </ProtectedRoute>
          }
        />


        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
