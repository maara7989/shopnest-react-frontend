import { ArrowUpRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card" style={{ "--card-index": index }}>
      <Link to={`/products/${product.id}`} className="product-image-link" aria-label={`View ${product.title}`}>
        <div className="product-image-wrap">
          <img src={product.image} alt={product.title} loading="lazy" />
          <span className="product-quick-view">Quick look <ArrowUpRight size={15} /></span>
        </div>
      </Link>
      <div className="product-card-info">
        <div>
          <p className="eyebrow product-category">{product.category}</p>
          <Link className="product-title" to={`/products/${product.id}`}>{product.title}</Link>
          <p className="product-rating"><span>★</span> {product.rating?.rate ?? "4.8"} <span className="rating-count">({product.rating?.count ?? 0})</span></p>
        </div>
        <div className="product-card-bottom">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button className="icon-button add-button" onClick={() => addToCart(product)} aria-label={`Add ${product.title} to bag`}>
            <Plus size={19} />
          </button>
        </div>
      </div>
    </article>
  );
}
