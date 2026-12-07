import { Zap, ShoppingCart } from 'lucide-react';

export default function Header({
  cantidad,
  onAbrirCarrito,
  onConsultarCompra,
  tieneOrden
}) {
  return (
    <header className="header">
      <div className="brand">
        <Zap size={32} />
        <div>
          <h1>NEXORA</h1>
          <span>TECH STORE</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        {tieneOrden && (
          <button
            className="cart-button"
            onClick={onConsultarCompra}
          >
            Consultar compra
          </button>
        )}

        <button
          className="cart-button"
          onClick={onAbrirCarrito}
        >
          <ShoppingCart size={22} />
          Carrito
          <span className="cart-count">{cantidad}</span>
        </button>
      </div>
    </header>
  );
}