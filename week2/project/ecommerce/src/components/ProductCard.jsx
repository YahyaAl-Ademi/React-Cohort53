import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="image-wrapper">
          <img src={product.image} alt={product.title} />
        </div>
        <p className="product-title">{product.title}</p>
      </Link>
    </div>
  );
}
