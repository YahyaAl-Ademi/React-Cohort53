import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import CategoryList from "./components/CategoryList";
import { Routes, Route } from "react-router-dom";
import ProductDetail from "./components/ProductDetail";
import useFetch from "./hooks/useFetch";
import FavouritesPage from "./components/FavouritesPage";
import { Link } from "react-router-dom";
import OfflinePage from "./components/OfflinePage";
import "./App.css";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const host = "fakestoreapi.com";
  const { data: categories } = useFetch(
    `https://${host}/products/categories`,
    []
  );
  console.log("Categories:", categories);

  const path =
    selectedCategory === "all"
      ? "products"
      : `products/category/${selectedCategory}`;
  const url = `https://${host}/${path}`;
  const { data: products, loading, error } = useFetch(url, [selectedCategory]);

  console.log("Products Data:", products);
  console.log("Loading:", loading);
  console.log("Error:", error);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOnline) return <OfflinePage />;

  if (loading) return <p>Loading....</p>;
  if (error)
    return <p style={{ color: "red", fontSize: "22px" }}>Error: {error}</p>;

  return (
    <div className="app-container">
      <h1
        style={{ marginLeft: "10px", fontSize: "36px", textAlign: "center" }}
        className="app-title"
      >
        Products
      </h1>
      <nav className="main-nav">
        <Link to="/">Products</Link>
        <Link to="/favourites">Favourites</Link>
      </nav>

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

              <ProductList products={products} />
            </>
          }
        />

        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/favourites" element={<FavouritesPage />} />
      </Routes>
    </div>
  );
}
