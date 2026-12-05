import { ShoppingCart, Package } from 'lucide-react';

export default function ProductCard({ producto, onAgregar }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <Package size={65} className="product-placeholder" />
      </div>

      <div className="product-info">
        <span className="stock">
          {producto.stock > 0
            ? `${producto.stock} disponibles`
            : 'Agotado'}
        </span>

        <h3>{producto.nombre}</h3>
        <p>{producto.descripcion}</p>

        <h2>
          ${producto.precio.toLocaleString('es-CL')}
        </h2>

        <button
          className="buy-button"
          disabled={producto.stock === 0}
          onClick={() => onAgregar(producto)}
        >
          <ShoppingCart size={18} />
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}