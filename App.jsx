
import React, { useState } from "react";
import AboutUs from "./AboutUs";
import ProductList, { Navbar } from "./ProductList";
import CartItem from "./CartItem";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      {page === "home" && (
        <>
          <Navbar onNavigate={setPage} />

          <section className="landing-page">
            <div className="landing-content">
              <h1>Welcome to Paradise Nursery</h1>
              <p>Bring nature into your home with beautiful plants.</p>

              <button
                className="get-started-button"
                onClick={() => setPage("products")}
              >
                Get Started
              </button>
            </div>
          </section>

          <AboutUs />
        </>
      )}

      {page === "products" && (
        <ProductList onNavigate={setPage} />
      )}

      {page === "cart" && (
        <CartItem onNavigate={setPage} />
      )}

      {page === "about" && (
        <>
          <Navbar onNavigate={setPage} />
          <AboutUs />
        </>
      )}
    </div>
  );
}

export default App;
