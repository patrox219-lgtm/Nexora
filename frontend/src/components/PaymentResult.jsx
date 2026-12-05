import { useState, useEffect } from 'react';
import {
  CheckCircle,
  XCircle,
  Clock,
  ShoppingBag,
  LoaderCircle,
} from 'lucide-react';

import { obtenerOrden } from '../api/shopApi';

function PaymentResult({ ordenId, resultado }) {
  const [orden, setOrden] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    let intentos = 0;
    let temporizador;

    async function consultarOrden() {
      try {
        const datos = await obtenerOrden(ordenId);

        if (!activo) return;

        setOrden(datos);
        setError('');
        intentos++;

        if (datos.estado === 'pagada' || intentos >= 10) {
          setCargando(false);
          return;
        }

        temporizador = setTimeout(consultarOrden, 3000);
      } catch {
        if (!activo) return;

        setError('No se pudo consultar el estado de la orden.');
        setCargando(false);
      }
    }

    consultarOrden();

    return () => {
      activo = false;
      clearTimeout(temporizador);
    };
  }, [ordenId]);

  const pagada = orden?.estado === 'pagada';
  const fallida = resultado === 'failure' && !pagada;

  function volverTienda() {
    localStorage.removeItem('nexora_orden_id');
    window.location.href = '/';
  }

  return (
    <div className="payment-result-page">
      <div className="payment-result-card">

        {cargando ? (
          <>
            <LoaderCircle
              size={75}
              className="payment-spinner"
            />
            <h1>Verificando pago...</h1>
            <p>Estamos consultando el estado de tu compra.</p>
          </>
        ) : error ? (
          <>
            <XCircle size={75} className="result-error" />
            <h1>Error de consulta</h1>
            <p>{error}</p>
          </>
        ) : pagada ? (
          <>
            <CheckCircle size={75} className="result-success" />
            <h1>¡Compra exitosa!</h1>
            <p>Tu pago ha sido confirmado correctamente.</p>
          </>
        ) : fallida ? (
          <>
            <XCircle size={75} className="result-error" />
            <h1>Pago no confirmado</h1>
            <p>El proceso de pago no finalizó exitosamente.</p>
          </>
        ) : (
          <>
            <Clock size={75} className="result-pending" />
            <h1>Pago pendiente</h1>
            <p>Estamos esperando la confirmación de Mercado Pago.</p>
          </>
        )}

        {orden && (
          <div className="payment-details">
            <div>
              <span>Número de orden</span>
              <strong>#{orden.id}</strong>
            </div>

            <div>
              <span>Método de pago</span>
              <strong>Mercado Pago</strong>
            </div>

            <div>
              <span>Estado de la orden</span>
              <strong>
                {pagada ? 'Aprobado' : orden.estado}
              </strong>
            </div>

            <div>
              <span>{pagada ? 'Total pagado' : 'Total de la orden'}</span>
              <strong>
                ${Number(orden.total).toLocaleString('es-CL')}
              </strong>
            </div>
          </div>
        )}

        <button
          className="return-store-button"
          onClick={volverTienda}
        >
          <ShoppingBag size={20} />
          Volver a la tienda
        </button>

      </div>
    </div>
  );
}

export default PaymentResult;