import React from "react";
import UserList from "./Frontend/UserList";
import "./App.css";

function App() {
    const jsonData = [
        { id: 1, name: "Laptop", price: 55000, image: "https://via.placeholder.com/150?text=Laptop" },
        { id: 2, name: "Smartphone", price: 25000, image: "https://via.placeholder.com/150?text=Smartphone" },
        { id: 3, name: "Headphones", price: 3000, image: "https://via.placeholder.com/150?text=Headphones" },
        { id: 4, name: "Shoes", price: 2000, image: "https://via.placeholder.com/150?text=Shoes" },
        { id: 5, name: "Backpack", price: 1500, image: "https://via.placeholder.com/150?text=Backpack" },
        { id: 6, name: "Smartwatch", price: 7000, image: "https://via.placeholder.com/150?text=Smartwatch" },
        { id: 7, name: "Tablet", price: 18000, image: "https://via.placeholder.com/150?text=Tablet" },
        { id: 8, name: "Refrigerator", price: 45000, image: "https://via.placeholder.com/150?text=Refrigerator" },
        { id: 9, name: "Microwave Oven", price: 12000, image: "https://via.placeholder.com/150?text=Microwave+Oven" },
        { id: 10, name: "Washing Machine", price: 32000, image: "https://via.placeholder.com/150?text=Washing+Machine" }
      ];
      
      

  return (
    <div>
      <h1>User Data</h1>
      <UserList products={jsonData} />
    </div>
  );
}

export default App;
