import {
  X,
  Trash2,
  ShoppingBag,
  CreditCard,
  LoaderCircle,
  ShieldCheck,
} from 'lucide-react';

export default function Cart({
  carrito,
  onCerrar,
  onEliminar,
  onPagar,
  procesandoPago,
  errorPago,
}) {
  const total = carrito.reduce(
    (suma, item) => suma + item.precio * item.cantidad,
    0
  );

  return (
    <div className="cart-overlay">
      <aside className="cart-panel">
        <div className="cart-header">
          <h2>Mi carrito</h2>

          <button
            className="icon-button"
            onClick={onCerrar}
            disabled={procesandoPago}
          >
            <X />
          </button>
        </div>

        {carrito.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={60} />
            <p>Tu carrito está vacío</p>
          </div>
        ) : (
          <>
            {carrito.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h4>{item.nombre}</h4>

                  <p>Cantidad: {item.cantidad}</p>

                  <strong>
                    ${(item.precio * item.cantidad)
                      .toLocaleString('es-CL')}
                  </strong>
                </div>

                <button
                  className="delete-button"
                  onClick={() => onEliminar(item.id)}
                  disabled={procesandoPago}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}

            <div className="cart-total">
              <h3>Total</h3>
              <h2>${total.toLocaleString('es-CL')}</h2>
            </div>

            {errorPago && (
              <p className="payment-error">
                {errorPago}
              </p>
            )}

            <button
              className="buy-button"
              onClick={onPagar}
              disabled={procesandoPago}
            >
              {procesandoPago ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="payment-spinner"
                  />
                  Procesando pago...
                </>
              ) : (
                <>
                  <CreditCard size={20} />
                  Pagar con Mercado Pago
                </>
              )}
            </button>

            <div className="secure-payment">
              <ShieldCheck size={16} />
              Pago seguro con Mercado Pago
            </div>
          </>
        )}
      </aside>
    </div>
  );
}