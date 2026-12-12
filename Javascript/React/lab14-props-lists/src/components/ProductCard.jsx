export default function ProductCard({ id, title, price, image, inStock, onAddToCart }) {
  const formattedPrice = new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(price);

  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{formattedPrice}</p>

      {/* Activity D: && badge for Free delivery above threshold */}
      {price > 10000 && <span className="badge">Free delivery</span>}

      {/* Activity D: Different label for out-of-stock */}
      <p>{inStock ? "In stock" : "Sold out"}</p>

      {/* Activity B: Callback to parent */}
      <button
        type="button"
        disabled={!inStock}
        onClick={() => onAddToCart(title)}
      >
        Add to cart
      </button>
    </div>
  );
}