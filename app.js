// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// App.jsx
import React from "react";
import Header from "./Header";
import ProductList from "./ProductList";
import "./styles.css";

function App() {
  return (
    <>
      <Header />
      <ProductList />
    </>
  );
}

export default App;
// products.js
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High quality wireless sound",
    price: 1999,
    category: "Electronics",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 2,
    name: "Running Shoes",
    description: "Comfortable and durable",
    price: 2499,
    category: "Footwear",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 3,
    name: "Smart Watch",
    description: "Track your fitness daily",
    price: 2999,
    category: "Gadgets",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 4,
    name: "Backpack",
    description: "Stylish and spacious",
    price: 999,
    category: "Accessories",
    image: "https://via.placeholder.com/150"
  }
];

export default products;
// Header.jsx
import React from "react";

const Header = () => {
  return (
    <header className="header">
      <h1>🛒 QuickCart</h1>
    </header>
  );
};

export default Header;
// ProductCard.jsx
import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p><strong>₹{product.price}</strong></p>
      <span className="category">{product.category}</span>
    </div>
  );
};

export default ProductCard;
// ProductList.jsx
import React from "react";
import ProductCard from "./ProductCard";
import products from "./products";

const ProductList = () => {
  return (
    <div className="grid">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};

export default ProductList;