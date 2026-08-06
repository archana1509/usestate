import { useEffect, useState } from "react";

function Inter3() {
  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      });
  }, []);

  function nextProduct() {
    if (index < products.length - 1) {
      setIndex(index + 1);
    }
  }

  function previousProduct() {
    if (index > 0) {
      setIndex(index - 1);
    }
  }

  function deleteProduct() {
    const newProducts = products.filter((_, i) => i !== index);

    setProducts(newProducts);

    if (index >= newProducts.length && newProducts.length > 0) {
      setIndex(newProducts.length - 1);
    }
  }

  if (products.length === 0) {
    return <h2>Loading...</h2>;
  }

  const product = products[index];

  return (
    <div className="container">
      <div className="card">
        <img
          src={product.image}
          alt={product.title}
          width="150"
          height="150"
        />

        <h2>{product.title}</h2>

        <p><b>Category:</b> {product.category}</p>

        <p><b>Price:</b> ${product.price.toFixed(2)}</p>

        <button onClick={previousProduct}>◀️ Previous</button>

        <button onClick={nextProduct}>Next ▶️</button>

        <button onClick={deleteProduct}>Delete</button>
      </div>
    </div>
  );
}

export default Inter3;