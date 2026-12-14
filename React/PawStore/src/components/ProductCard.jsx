import ProductImage from './ProductImage.jsx';
export default function ProductCard({ product, onDetail }) {
  return (
    <article className="product-card">
      <ProductImage product={product} />
      <div className="card-content">
        <h2>{product.nombre}</h2>
        <p className="price">₡{product.precio}</p>
        <p className="category">{product.categoria}</p>
        <button onClick={() => onDetail(product.id)}>Ver detalles</button>
      </div>
    </article>
  );
}
