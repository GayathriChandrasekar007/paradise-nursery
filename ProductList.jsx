
import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./features/cart/CartSlice";
import products from "./data/products";

function ProductList() {
  const dispatch = useDispatch();

  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <main className="page-container">
      <h1>Our Plants</h1>
      <p>Choose your favourite plants and add them to your cart.</p>

      {categories.map((category) => (
        <section key={category}>
          <h2>{category}</h2>

          <div className="product-grid">
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <div className="product-card" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <h3>{product.name}</h3>
                  <p>Price: ${product.price}</p>

                  <button onClick={() => dispatch(addItem(product))}>
                    Add to Cart
                  </button>
                </div>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}

export default ProductList;
