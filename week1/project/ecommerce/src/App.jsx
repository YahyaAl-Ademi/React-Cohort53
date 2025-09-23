import { useState } from "react";
import ProductList from "./components/ProductList";
import CategoryList from "./components/CategoryList";
import productsData from "./data/all-products";
import categories from "./data/all-categories";
import "./App.css";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts =
  selectedCategory.replace("FAKE: ", "").toLowerCase() === "all"
    ? productsData
    : productsData.filter(
        (product) =>
          product.category.replace("FAKE: ", "").toLowerCase() ===
          selectedCategory.replace("FAKE: ", "").toLowerCase()
      );



  return (
    <div className="app-container">
      <h1 style={{marginLeft:"10px", fontSize:"36px"}} className="app-title">Ecommerce Store</h1>
      
      {/* Pass selectedCategory and setter */}
      <CategoryList
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      
      <ProductList products={filteredProducts} />
    </div>
  );
}
