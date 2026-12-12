import styles from "./ProductCard.jsx";

export default function ProductCard() {
  const product = {
    title: "Mechanical Keyboard",
    price: 12500,
    inStock: true,
  };

  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>Rs {product.price}</p>
      <p>{product.inStock ? "In stock" : "Out of stock"}</p>
      <button disabled={!product.inStock}>Add to cart</button>
    </article>
  );
}