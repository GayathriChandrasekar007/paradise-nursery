
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeItem,
  updateQuantity,
  clearCart,
} from "./features/cart/CartSlice";
import { Navbar } from "./ProductList";

function CartItem({ onNavigate = () => {} }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const calculateTotalCost = (item) => {
    return item.price * item.quantity;
  };

  const calculateTotalAmount = () => {
    return cartItems.reduce(
      (total, item) => total + calculateTotalCost(item),
      0
    );
  };

  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1,
      })
    );
  };

  const handleDecrement = (item) => {
    if (item.quantity === 1) {
      dispatch(removeItem(item.id));
    } else {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: item.quantity - 1,
        })
      );
    }
  };

  const handleDelete = (id) => {
    dispatch(removeItem(id));
  };

  const handleCheckout = () => {
    alert("Checkout is coming soon! Thank you for shopping with Paradise Nursery.");
  };

  return (
    <div>
      <Navbar onNavigate={onNavigate} />

      <main className="page-container">
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div>
            <h2>Your cart is empty!</h2>
            <p>Add some beautiful plants to your cart.</p>

            <button
              className="get-started-button"
              onClick={() => onNavigate("products")}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />

                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.name}</h3>

                    <p className="cart-item-price">
                      Unit Price: ${item.price.toFixed(2)}
                    </p>

                    <p className="cart-item-quantity">
                      Quantity: {item.quantity}
                    </p>

                    <p className="cart-item-total">
                      Item Total: ${calculateTotalCost(item).toFixed(2)}
                    </p>

                    <div className="quantity-controls">
                      <button
                        className="cart-item-decrement"
                        onClick={() => handleDecrement(item)}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        className="cart-item-increment"
                        onClick={() => handleIncrement(item)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="cart-item-delete"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>
                Total Amount: ${calculateTotalAmount().toFixed(2)}
              </h2>

              <button
                className="get-started-button"
                onClick={handleCheckout}
              >
                Checkout
              </button>

              <button
                className="get-started-button"
                onClick={() => onNavigate("products")}
              >
                Continue Shopping
              </button>

              <button
                className="cart-item-delete"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default CartItem;
