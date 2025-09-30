import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import CategoryList from "./components/CategoryList";
import { fetchCategories, fetchProducts } from "./Api";
import { Routes, Route } from "react-router-dom";
import ProductDetail from "./components/ProductDetail";

import "./App.css";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [productsData, setProductsData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getCategories() {
      try {
        setLoading(true);
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getCategories();
  }, []);

  useEffect(() => {
    async function getProducts() {
      try {
        setLoading(true);
        const data = await fetchProducts(selectedCategory);
        setProductsData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getProducts();
  }, [selectedCategory]);

  if (loading) return <p>Loading....</p>;
  if (error)
    return <p style={{ color: "red", fontSize: "22px" }}>Error: {error}</p>;

  return (
    <div className="app-container">
      <h1
        style={{ marginLeft: "10px", fontSize: "36px", textAlign: "center" }}
        className="app-title"
      >
        Ecommerce Store
      </h1>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <CategoryList
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />

              <ProductList products={productsData} />
            </>
          }
        />

        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}
