import { Link } from "react-router-dom";

import { useContext } from "react";
import { FavouritesContext } from "../context/FavouritesContext";
import heartFilled from "../assets/heart-regular.svg";
import heartOutline from "../assets/heart-solid.svg";

export default function ProductCard({ product }) {
  const { favourites, toggleFavourite } = useContext(FavouritesContext);
  const isFav = favourites.includes(product.id);
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="image-wrapper">
          <img src={product.image} alt={product.title} />
        </div>

        <p className="product-title">{product.title}</p>
      </Link>
      <img
        className="heart-icon"
        src={isFav ? heartOutline : heartFilled}
        alt="favourite"
        onClick={() => toggleFavourite(product.id)}
      />
    </div>
  );
}
