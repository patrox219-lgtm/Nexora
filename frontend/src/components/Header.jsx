import { Zap, ShoppingCart } from 'lucide-react';

export default function Header({ cantidad, onAbrirCarrito }) {
  return (
    <header className="header">
      <div className="brand">
        <Zap size={32} />
        <div>
          <h1>NEXORA</h1>
          <span>TECH STORE</span>
        </div>
      </div>

      <button
        className="cart-button"
        onClick={onAbrirCarrito}
      >
        <ShoppingCart size={22} />
        Carrito
        <span className="cart-count">{cantidad}</span>
      </button>
    </header>
  );
}