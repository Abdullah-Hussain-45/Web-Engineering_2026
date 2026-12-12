import { useState } from "react";

export default function CartSummary() {
  const [items, setItems] = useState([
    { id: 1, name: "Keyboard", price: 12500 },
    { id: 2, name: "Mouse", price: 4200 },
  ]);

  // Derived directly during render — no useState or useEffect needed!
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const isEmpty = items.length === 0;

  return (
    <div>
      <h3>Cart Summary</h3>
      {isEmpty ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                {item.name} — Rs {item.price}
              </li>
            ))}
          </ul>
          <p><strong>Total:</strong> Rs {total}</p>
        </>
      )}
      <button type="button" onClick={() => setItems([])}>
        Clear Cart
      </button>
    </div>
  );
}