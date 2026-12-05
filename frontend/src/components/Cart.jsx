import { X, Trash2, ShoppingBag } from 'lucide-react';

export default function Cart({ carrito, onCerrar, onEliminar }) {
  const total = carrito.reduce(
    (suma, item) => suma + item.precio * item.cantidad,
    0
  );

  return (
    <div className="cart-overlay">
      <aside className="cart-panel">
        <div className="cart-header">
          <h2>Mi carrito</h2>
          <button className="icon-button" onClick={onCerrar}>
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
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}

            <div className="cart-total">
              <h3>Total</h3>
              <h2>${total.toLocaleString('es-CL')}</h2>
            </div>

            <button className="buy-button" disabled>
              Continuar al pago
            </button>
          </>
        )}
      </aside>
    </div>
  );
}