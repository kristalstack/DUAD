export default function ProductImage({ product }) {
  return (
    <div className="product-image">
      <img
        src={product.imagen}
        alt={product.nombre}
        onError={(event) => {
          event.currentTarget.hidden = true;
        }}
      />
      <span aria-hidden="true">{product.nombre}</span>
    </div>
  );
}
