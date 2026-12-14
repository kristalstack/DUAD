import ProductCard from '../components/ProductCard.jsx';
export default function Catalog({ products, onDetail }) {
  if (products.length === 0)
    return (
      <section className="empty">
        No hay productos disponibles por el momento.
      </section>
    );
  return (
    <section className="container catalog">
      <h1>Catálogo de productos</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onDetail={onDetail} />
        ))}
      </div>
    </section>
  );
}
