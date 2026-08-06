import { useState } from "react";

function ProductCard({ name, price }) {
  const [quantity, setQuantity] = useState(0);

  function increase() {
    setQuantity(quantity + 1);
  }

  function decrease() {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  }

  return (
    <div className="card">
      <h2>{name}</h2>
      <h3>₹{price}</h3>

      <p>Quantity : {quantity}</p>

      <button onClick={decrease}>➖</button>
      <button onClick={increase}>➕</button>
    </div>
  );
}

function Task1() {
  return (
    <div className="container">
      <ProductCard name="Laptop" price={65000} />
      <ProductCard name="Mouse" price={700} />
    </div>
  );
}

export default Task1;
