import ProductCard from "./ProductCard";

export default function ProductList({ products, onAddToCart }) {
  // Activity D: Empty state check
  if (products.length === 0) {
    return <p className="empty">No products match.</p>;
  }

  // Activity C: Map array to cards with stable ID keys
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}