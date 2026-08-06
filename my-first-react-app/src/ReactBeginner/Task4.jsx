import { useState } from "react";

function Task4() {
  const products = [
    { name: "Mouse", price: 700 },
    { name: "Keyboard", price: 1800 },
    { name: "Laptop", price: 65000 },
  ];

  const [cart, setCart] = useState([]);

  function addToCart(product) {
    if (!cart.includes(product.name)) {
      setCart([...cart, product.name]);
    }
  }

  return (
    <div className="container">
      <div>
        <h2>🛒 Cart Items : {cart.length}</h2>

        {products.map((product, index) => (
          <div className="card" key={index}>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            {cart.includes(product.name) ? (
              <button disabled>Added ✓</button>
            ) : (
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Task4;