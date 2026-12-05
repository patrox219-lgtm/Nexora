import ProductCard from './ProductCard';

export default function ProductList({ productos, onAgregar }) {
  if (productos.length === 0) {
    return <p>No hay productos disponibles.</p>;
  }

  return (
    <section className="product-grid">
      {productos.map((producto) => (
        <ProductCard
          key={producto.id}
          producto={producto}
          onAgregar={onAgregar}
        />
      ))}
    </section>
  );
}