import React from "react";
import { useSelector } from "react-redux";

function Checkout() {
  const cartItems = useSelector(state => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h1>Checkout</h1>
      <h2>Total Amount: ₹{total}</h2>
      <button>Proceed to Payment</button>
    </div>
  );
}

export default Checkout;