import { useState } from "react";
import { products } from "./data/products";
import ProductList from "./components/ProductList";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  // 1. Filter BEFORE passing to ProductList (where .map() happens)
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  function handleAddToCart(title) {
    alert("Added " + title);
  }

  const categories = ["all", "input", "display", "accessory", "audio"];

  return (
    <main className="container">
      <h1>Catalogue</h1>

      {/* Category Filter Strip */}
      <div className="filter-strip" style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            style={{
              fontWeight: selectedCategory === cat ? "bold" : "normal",
              textTransform: "capitalize"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <p>Showing {filteredProducts.length} products</p>
      <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
    </main>
  );
}