export default function ProductCard({ product }) {
    return (
      <div className="product-card">
        <img src={product.image} alt="image" className="product-image" />
        <p className="product-title">{product.title}</p>
      </div>
    );
  }
  