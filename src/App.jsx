import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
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
  const [inventario, setInventario] = useState([]);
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

      if (Array.isArray(productosData)) {
        setInventario(
          productosData.map(function (p) {
            return normalizarProducto(p, cats);
          })
        );
      }
    } catch (error) {
      console.error('Error al cargar datos del backend:', error.message);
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
      </Routes>
    </div>
  );
}