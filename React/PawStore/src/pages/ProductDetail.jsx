import ProductImage from '../components/ProductImage.jsx';
export default function ProductDetail({ product, onBack }) {
  return (
    <section className="container detail">
      <div className="detail-image">
        <ProductImage product={product} />
      </div>
      <div className="detail-info">
        <h1>{product.nombre}</h1>
        <p className="price">₡{product.precio}</p>
        <p className="category">{product.categoria}</p>
        <p>{product.descripcion}</p>
        <p className="detail-note">
          Más adelante aquí se podrá agregar este producto al carrito y
          completar la compra.
        </p>
        <button onClick={onBack}>Volver al catálogo</button>
      </div>
    </section>
  );
}
