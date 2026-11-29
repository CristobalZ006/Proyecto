import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/organisms/Footer';

export default function NotFound() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="container my-5 flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center">
        <h1 className="display-1 fw-bold text-danger">404</h1>
        <h3 className="text-white mb-3">Ruta no encontrada</h3>
        <p className="text-secondary mb-4" style={{ maxWidth: '450px' }}>
          La dirección que ingresaste no existe o está mal escrita. Verifica la URL o regresa al catálogo principal.
        </p>
        <Link to="/" className="btn btn-danger fw-bold px-4 py-2">
          Volver al Inicio
        </Link>
      </div>
      <Footer />
    </div>
  );
}