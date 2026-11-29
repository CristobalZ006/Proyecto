import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/organisms/Footer';
import { useAuth } from '../context/AuthContext';
import { obtenerBoletas } from '../services/boletaService';

export default function Admin({ productos = [], onAgregarProducto, onEliminarProducto }) {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const esAdmin = usuario?.rol === 'ADMIN';

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: '',
    precio: '',
    imagen: '',
    categoria: 'Vandal'
  });

  const [boletas, setBoletas] = useState([]);
  const [notificacion, setNotificacion] = useState('');

  useEffect(function () {
    async function cargarBoletas() {
      try {
        const data = await obtenerBoletas();
        if (Array.isArray(data)) {
          setBoletas(data);
        }
      } catch (err) {
        console.warn('No se pudieron cargar las boletas:', err.message);
      }
    }
    cargarBoletas();
  }, []);

  function mostrarNotificacion(msj) {
    setNotificacion(msj);
    setTimeout(function () {
      setNotificacion('');
    }, 3000);
  }

  function handleLogout() {
    cerrarSesion();
    navigate('/login-admin');
  }

  function handleProductoChange(e) {
    setNuevoProducto({ ...nuevoProducto, [e.target.name]: e.target.value });
  }

  async function handleAgregar(e) {
    e.preventDefault();

    if (!nuevoProducto.nombre || !nuevoProducto.precio || !nuevoProducto.imagen) {
      alert('Por favor completa todos los campos del producto.');
      return;
    }

    try {
      await onAgregarProducto({
        nombre: nuevoProducto.nombre,
        precio: Number(nuevoProducto.precio),
        imagen: nuevoProducto.imagen,
        categoria: nuevoProducto.categoria
      });

      mostrarNotificacion(`✅ Producto "${nuevoProducto.nombre}" añadido al inventario.`);
      setNuevoProducto({
        nombre: '',
        precio: '',
        imagen: '',
        categoria: 'Vandal'
      });
    } catch {
      // El error ya lo muestra App.jsx
    }
  }

  async function handleEliminar(id, nombre) {
    if (window.confirm(`¿Estás seguro de eliminar "${nombre}" del catálogo?`)) {
      try {
        await onEliminarProducto(id);
        mostrarNotificacion(`🗑️ Producto "${nombre}" eliminado del sistema.`);
      } catch {
        // El error ya lo muestra App.jsx
      }
    }
  }

  const totalVP = productos.reduce(function (acc, p) {
    return acc + (Number(p.precio) || 0);
  }, 0);

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-dark bg-dark border-bottom border-warning py-3">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <span className="fw-bold text-warning fs-4">ValoSpark Admin</span>
            <span className="badge bg-warning text-dark fw-bold">{usuario?.rol}</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={function () { navigate('/'); }}
            >
              Ver Tienda Pública
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm fw-bold"
              onClick={handleLogout}
            >
              🚪 Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      <div className="container my-5 flex-grow-1">
        <div className="mb-4 border-bottom border-secondary pb-3">
          <h2 className="text-white mb-0">
            {esAdmin ? '⚙️ Panel de Administración' : '📋 Panel de Vendedor'}
          </h2>
          <small className="text-secondary">
            Sesión activa: <span className="text-warning">{usuario?.correo}</span> ({usuario?.rol})
          </small>
        </div>

        {notificacion && (
          <div className="alert alert-info text-center fw-bold bg-dark text-info border-info mb-4">
            {notificacion}
          </div>
        )}

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <div className="bg-dark p-3 rounded border border-secondary text-center">
              <p className="text-secondary mb-1">Total de Productos</p>
              <h3 className="text-white fw-bold mb-0">{productos.length}</h3>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="bg-dark p-3 rounded border border-secondary text-center">
              <p className="text-secondary mb-1">Valor Total del Inventario</p>
              <h3 className="text-warning fw-bold mb-0">{totalVP} VP</h3>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="bg-dark p-3 rounded border border-secondary text-center">
              <p className="text-secondary mb-1">Órdenes / Boletas</p>
              <h3 className="text-success fw-bold mb-0">{boletas.length}</h3>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-5">
          {esAdmin && (
            <div className="col-12 col-lg-5">
              <div className="bg-dark p-4 rounded border border-secondary">
                <h4 className="text-warning mb-3">➕ Añadir Producto</h4>

                <form onSubmit={handleAgregar}>
                  <div className="mb-3">
                    <label className="form-label text-light">Nombre del Producto</label>
                    <input
                      type="text"
                      className="form-control bg-secondary text-white border-0"
                      name="nombre"
                      value={nuevoProducto.nombre}
                      onChange={handleProductoChange}
                      placeholder="Ej. Vandal Imperium"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label text-light">Precio en VP</label>
                    <input
                      type="number"
                      className="form-control bg-secondary text-white border-0"
                      name="precio"
                      value={nuevoProducto.precio}
                      onChange={handleProductoChange}
                      placeholder="Ej. 2175"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label text-light">Categoría</label>
                    <select
                      className="form-select bg-secondary text-white border-0"
                      name="categoria"
                      value={nuevoProducto.categoria}
                      onChange={handleProductoChange}
                    >
                      <option value="Vandal">Vandal</option>
                      <option value="Phantom">Phantom</option>
                      <option value="Operator">Operator</option>
                      <option value="Packs">Packs</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-light">URL de la Imagen</label>
                    <input
                      type="url"
                      className="form-control bg-secondary text-white border-0"
                      name="imagen"
                      value={nuevoProducto.imagen}
                      onChange={handleProductoChange}
                      placeholder="https://..."
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-success w-100 fw-bold py-2">
                    Guardar en el Sistema
                  </button>
                </form>
              </div>
            </div>
          )}

          <div className={esAdmin ? 'col-12 col-lg-7' : 'col-12'}>
            <div className="bg-dark p-4 rounded border border-secondary">
              <h4 className="text-warning mb-3">📋 Control de Catálogo</h4>

              {productos.length === 0 ? (
                <p className="text-secondary text-center py-4">No hay artículos registrados actualmente.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-dark table-hover align-middle">
                    <thead>
                      <tr className="border-secondary text-secondary">
                        <th>Vista</th>
                        <th>Nombre</th>
                        <th>Categoría</th>
                        <th>Precio</th>
                        {esAdmin && <th className="text-center">Acción</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {productos.map(function (item) {
                        return (
                          <tr key={item.id} className="border-secondary">
                            <td>
                              <img
                                src={item.imagen}
                                alt={item.nombre}
                                style={{ width: '55px', height: '35px', objectFit: 'contain' }}
                              />
                            </td>
                            <td className="fw-bold">{item.nombre}</td>
                            <td><span className="badge bg-secondary">{item.categoria}</span></td>
                            <td className="text-warning fw-bold">{item.precio} VP</td>
                            {esAdmin && (
                              <td className="text-center">
                                <button
                                  className="btn btn-outline-danger btn-sm"
                                  onClick={function () { handleEliminar(item.id, item.nombre); }}
                                >
                                  🗑️ Eliminar
                                </button>
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-dark p-4 rounded border border-secondary">
          <h4 className="text-warning mb-3">🧾 Historial de Boletas / Órdenes</h4>
          {boletas.length === 0 ? (
            <p className="text-secondary text-center py-3 mb-0">Aún no hay boletas registradas.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle mb-0">
                <thead>
                  <tr className="border-secondary text-secondary">
                    <th>ID Boleta</th>
                    <th>ID Usuario</th>
                    <th>Fecha</th>
                    <th>Ítems</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {boletas.map(function (b) {
                    return (
                      <tr key={b.id} className="border-secondary">
                        <td className="fw-bold">#{b.id}</td>
                        <td>Usuario #{b.usuarioId}</td>
                        <td>{b.fecha ? new Date(b.fecha).toLocaleString() : 'Registrada'}</td>
                        <td>{Array.isArray(b.detalles) ? b.detalles.length : 0}</td>
                        <td className="text-warning fw-bold">{b.total} VP</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}