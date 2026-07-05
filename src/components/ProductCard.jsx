export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img
        className="product-card__image"
        src={product.image}
        alt={product.title}
        onError={(event) => {
          event.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
        }}
      />
      <div className="product-card__body">
        <h2>{product.title}</h2>
        <p className="product-card__category">{product.category}</p>
        <p className="product-card__price">${product.price.toFixed(2)}</p>
      </div>
    </article>
  );
}
