import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function Products() {
  const dispatch = useDispatch();
  const [message, setMessage] = useState("");

  const products = [
    { id: 1, name: "iPhone 15", price: 80000 },
    { id: 2, name: "Samsung S24", price: 70000 },
    { id: 3, name: "MacBook Air", price: 95000 },
    { id: 4, name: "Gaming Mouse", price: 2500 },
    { id: 5, name: "Mechanical Keyboard", price: 4500 },
    { id: 6, name: "AirPods Pro", price: 22000 },
    { id: 7, name: "Smart Watch", price: 12000 },
    { id: 8, name: "Gaming Laptop", price: 110000 },
    { id: 9, name: "Monitor", price: 18000 },
    { id: 10, name: "Headphones", price: 3500 },
    { id: 11, name: "Tablet", price: 28000 },
    { id: 12, name: "Camera", price: 65000 },
    { id: 13, name: "Drone", price: 55000 },
    { id: 14, name: "Bluetooth Speaker", price: 7000 },
    { id: 15, name: "Power Bank", price: 2500 },
    { id: 16, name: "WiFi Router", price: 3000 },
    { id: 17, name: "External SSD", price: 8500 },
    { id: 18, name: "Printer", price: 12000 },
    { id: 19, name: "Projector", price: 40000 },
    { id: 20, name: "VR Headset", price: 45000 }
  ];

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));

    setMessage(`${product.name} added to cart ✅`);

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  return (
    <div className="products-page">
      <h1>Our Products 🛒</h1>

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <h2>{product.name}</h2>
            <p>₹{product.price}</p>

            <button onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;