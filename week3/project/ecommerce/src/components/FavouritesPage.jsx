import { useContext, useEffect, useState } from "react";
import { FavouritesContext } from "../context/FavouritesContext";
import ProductCard from "./ProductCard";

export default function FavouritesPage() {
  const { favourites } = useContext(FavouritesContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (favourites.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }

    async function fetchFavourites() {
      try {
        setLoading(true);
        const responses = await Promise.all(
          favourites.map((id) =>
            fetch(`https://fakestoreapi.com/products/${id}`).then((res) => {
              if (!res.ok) throw new Error("Failed to fetch product");
              return res.json();
            })
          )
        );
        setProducts(responses);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchFavourites();
  }, [favourites]);

  if (loading) return <p>Loading favourites...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (products.length === 0) return <p style={{fontSize:"24px",fontWeight:"bold"}}>No favourites yet.</p>;

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
