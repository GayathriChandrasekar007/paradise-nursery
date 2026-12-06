
import React, { useState } from "react";
import AboutUs from "./AboutUs";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <nav className="navbar">
        <h2>Paradise Nursery</h2>
        <div>
          <a href="#" onClick={() => setPage("home")}>Home</a>
          <a href="#" onClick={() => setPage("products")}>Plants</a>
          <a href="#" onClick={() => setPage("about")}>About Us</a>
          <a href="#" onClick={() => setPage("cart")}>Cart</a>
        </div>
      </nav>

      {page === "home" && (
        <>
          <section className="landing-page">
            <div className="landing-content">
              <h1>Welcome to Paradise Nursery</h1>
              <p>Bring nature into your home with our beautiful plants.</p>
              <button onClick={() => setPage("products")}>
                Get Started
              </button>
            </div>
          </section>
          <AboutUs />
        </>
      )}

      {page === "products" && <ProductList />}
      {page === "about" && <AboutUs />}
      {page === "cart" && <CartItem />}
    </div>
  );
}

export default App;
