import React, { useState } from "react";
import "./UserList.css";

function UserList({ products }) {
  const [cart, setCart] = useState([]); 


  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };


  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
   
      <div className="container">
        {products.map((product) => (
          <div key={product.id} className="sub-container">
            <img 
              src={product.image} 
              alt={product.name} 
              width="150" 
              height="150" 
              style={{ borderRadius: "8px" }}
            />
            <h2>{product.name}</h2>
            <p><b>Price:</b> ₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      
      <div className="cart-box">
        <h2>🛒 Cart</h2>
        {cart.length === 0 ? (
          <p>No products added yet.</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ₹{item.price}
              </li>
            ))}
          </ul>
        )}
        <h3>Total Price: ₹{totalPrice}</h3>
      </div>
    </div>
  );
}

export default UserList;
