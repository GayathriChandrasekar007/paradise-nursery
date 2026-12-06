
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./features/cart/CartSlice";

// Three categories with six plants in each category
export const plantsArray = [
  {
    id: 1,
    name: "Snake Plant",
    category: "Air Purifying Plants",
    price: 15,
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b8b?w=500",
  },
  {
    id: 2,
    name: "Peace Lily",
    category: "Air Purifying Plants",
    price: 18,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500",
  },
  {
    id: 3,
    name: "Areca Palm",
    category: "Air Purifying Plants",
    price: 22,
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=500",
  },
  {
    id: 4,
    name: "Spider Plant",
    category: "Air Purifying Plants",
    price: 12,
    image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=500",
  },
  {
    id: 5,
    name: "Boston Fern",
    category: "Air Purifying Plants",
    price: 16,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
  },
  {
    id: 6,
    name: "Rubber Plant",
    category: "Air Purifying Plants",
    price: 20,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500",
  },
  {
    id: 7,
    name: "Aloe Vera",
    category: "Succulents",
    price: 10,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
  },
  {
    id: 8,
    name: "Jade Plant",
    category: "Succulents",
    price: 14,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500",
  },
  {
    id: 9,
    name: "Echeveria",
    category: "Succulents",
    price: 9,
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500",
  },
  {
    id: 10,
    name: "Haworthia",
    category: "Succulents",
    price: 11,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
  },
  {
    id: 11,
    name: "Zebra Cactus",
    category: "Succulents",
    price: 13,
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500",
  },
  {
    id: 12,
    name: "String of Pearls",
    category: "Succulents",
    price: 17,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
  },
  {
    id: 13,
    name: "Monstera",
    category: "Decorative Plants",
    price: 25,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500",
  },
  {
    id: 14,
    name: "Fiddle Leaf Fig",
    category: "Decorative Plants",
    price: 30,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
  },
  {
    id: 15,
    name: "Calathea",
    category: "Decorative Plants",
    price: 21,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
  },
  {
    id: 16,
    name: "Bird of Paradise",
    category: "Decorative Plants",
    price: 35,
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=500",
  },
  {
    id: 17,
    name: "Dracaena",
    category: "Decorative Plants",
    price: 24,
    image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=500",
  },
  {
    id: 18,
    name: "Chinese Evergreen",
    category: "Decorative Plants",
    price: 19,
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500",
  },
];

// Shared navigation bar used on the Plants and Cart pages
export function Navbar({ onNavigate }) {
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h2>Paradise Nursery</h2>

      <ul>
        <li>
          <button onClick={() => onNavigate("home")}>Home</button>
        </li>
        <li>
          <button onClick={() => onNavigate("products")}>Plants</button>
        </li>
        <li>
          <button onClick={() => onNavigate("cart")}>
            🛒 Cart ({totalQuantity})
          </button>
        </li>
      </ul>
    </nav>
  );
}

function ProductList({ onNavigate = () => {} }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [addedToCart, setAddedToCart] = useState({});

  const categories = [...new Set(plantsArray.map((plant) => plant.category))];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((previous) => ({
      ...previous,
      [plant.name]: true,
    }));
  };

  return (
    <div>
      <Navbar onNavigate={onNavigate} />

      <main className="page-container">
        <h1>Our Plants</h1>
        <p>Explore our collection and bring nature into your home.</p>

        {categories.map((category) => (
          <section key={category}>
            <h2>{category}</h2>

            <div className="product-grid">
              {plantsArray
                .filter((plant) => plant.category === category)
                .map((plant) => {
                  const alreadyInCart = cartItems.some(
                    (item) => item.id === plant.id
                  );

                  const isAdded =
                    addedToCart[plant.name] || alreadyInCart;

                  return (
                    <div className="product-card" key={plant.id}>
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="plant-image"
                      />

                      <h3>{plant.name}</h3>
                      <p className="plant-price">
                        Price: ${plant.price.toFixed(2)}
                      </p>

                      <button
                        className="add-to-cart-button"
                        onClick={() => handleAddToCart(plant)}
                        disabled={isAdded}
                      >
                        {isAdded ? "Added to Cart" : "Add to Cart"}
                      </button>
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
