import { useState, useEffect } from 'react';
import { Zap, ShieldCheck, Truck } from 'lucide-react';

import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import PaymentResult from './components/PaymentResult';

import {
  obtenerProductos,
  crearOrden,
  crearPreferencia,
} from './api/shopApi';

import './App.css';

export default function App() {
  const parametros = new URLSearchParams(window.location.search);
  const resultado = parametros.get('resultado');
  const ordenId = Number(parametros.get('ordenId'));

  const esRetornoPago =
    ['success', 'failure', 'pending'].includes(resultado) &&
    Number.isInteger(ordenId) &&
    ordenId > 0;

  if (esRetornoPago) {
    return (
      <PaymentResult
        ordenId={ordenId}
        resultado={resultado}
      />
    );
  }

  return <Tienda />;
}

function Tienda() {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [procesandoPago, setProcesandoPago] = useState(false);
  const [errorPago, setErrorPago] = useState('');

  const ordenGuardada = Number(
    localStorage.getItem('nexora_orden_id')
  );

  const tieneOrden =
    Number.isInteger(ordenGuardada) && ordenGuardada > 0;

  useEffect(() => {
    obtenerProductos()
      .then((datos) => setProductos(datos))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  function consultarCompra() {
    if (tieneOrden) {
      window.location.href =
        `/?resultado=pending&ordenId=${ordenGuardada}`;
    }
  }

  function agregarProducto(producto) {
    if (procesandoPago || producto.stock <= 0) {
      return;
    }

    setErrorPago('');

    setCarrito((anterior) => {
      const existente = anterior.find(
        (item) => item.id === producto.id
      );

      if (existente) {
        if (existente.cantidad >= producto.stock) {
          return anterior;
        }

        return anterior.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...anterior, { ...producto, cantidad: 1 }];
    });
  }

  function eliminarProducto(id) {
    if (procesandoPago) return;

    setErrorPago('');

    setCarrito((anterior) =>
      anterior.filter((item) => item.id !== id)
    );
  }

  async function continuarPago() {
    if (carrito.length === 0 || procesandoPago) {
      return;
    }

    setProcesandoPago(true);
    setErrorPago('');

    try {
      const orden = await crearOrden(carrito);

      const preferencia = await crearPreferencia(orden.id);

      if (!preferencia.checkoutUrl) {
        throw new Error('No se recibió la URL de pago');
      }

      localStorage.setItem(
        'nexora_orden_id',
        String(orden.id)
      );

      window.location.href = preferencia.checkoutUrl;

    } catch (err) {
      setErrorPago(err.message);
      setProcesandoPago(false);
    }
  }

  const cantidad = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  );

  return (
    <>
      <Header
        cantidad={cantidad}
        onAbrirCarrito={() => setCarritoAbierto(true)}
        tieneOrden={tieneOrden}
        onConsultarCompra={consultarCompra}
      />

      <main className="container">
        <section className="hero">
          <span className="hero-label">
            <Zap size={16} /> TECNOLOGÍA A OTRO NIVEL
          </span>

          <h1>
            Potencia tu mundo
            <br />
            <span>con Nexora.</span>
          </h1>

          <p>
            Descubre tecnología y accesorios para llevar
            tu experiencia al siguiente nivel.
          </p>
        </section>

        <section className="benefits">
          <div>
            <Zap /> Tecnología de calidad
          </div>

          <div>
            <ShieldCheck /> Compra protegida
          </div>

          <div>
            <Truck /> Envíos a todo Chile
          </div>
        </section>

        <div className="section-heading">
          <h2>Nuestros productos</h2>
          <p>{productos.length} productos disponibles</p>
        </div>

        {cargando ? (
          <p className="status">
            Cargando productos...
          </p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : (
          <ProductList
            productos={productos}
            onAgregar={agregarProducto}
          />
        )}
      </main>

      {carritoAbierto && (
        <Cart
          carrito={carrito}
          onCerrar={() => setCarritoAbierto(false)}
          onEliminar={eliminarProducto}
          onPagar={continuarPago}
          procesandoPago={procesandoPago}
          errorPago={errorPago}
        />
      )}

      <footer>
        NEXORA STORE — Proyecto académico
      </footer>
    </>
  );
}