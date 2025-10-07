import { useContext } from "react";
import { FavouritesContext } from "../context/FavouritesContext";
import heartFilled from "../assets/heart-regular.svg";
import heartOutline from "../assets/heart-solid.svg";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useNavigate } from "react-router-dom";

export default function ProductDetail() {
  const navigate = useNavigate();

  const { id } = useParams();
  const { favourites, toggleFavourite } = useContext(FavouritesContext);

  const isFav = favourites.includes(Number(id));

  const url = `https://fakestoreapi.com/products/${id}`;
  const { data: product, loading, error } = useFetch(url);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div className="product-detail">
      <h2>{product.title}</h2>
      <img
        src={product.image}
        alt={product.title}
        className="product-detail-image"
      />
      <img
        className="heart-icon"
        src={isFav ? heartOutline : heartFilled}
        alt="favourite"
        onClick={() => toggleFavourite(product.id)}
      />
      <p>
        <strong>Description: </strong>
        {product.description}
      </p>
      <p>
        <strong>Price:</strong> ${product.price}
      </p>
      <p>
        <strong>Category:</strong> {product.category}
      </p>
      <p>
        <strong>Rating:</strong> rate: {product.rating?.rate} | count:{" "}
        {product.rating?.count}
      </p>

      <span
        onClick={() => navigate("/")}
        style={{
          cursor: "pointer",
          color: "#1e90ff",
          textDecoration: "underline",
          fontWeight: "bold",
        }}
      >
        Back to All Products
      </span>
    </div>
  );
}
