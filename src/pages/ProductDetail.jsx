import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Heart, ShieldCheck, Truck } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../services/products.js";
import { useCart } from "../context/CartContext.jsx";
import { ErrorState, LoadingState } from "../components/LoadState.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getProduct(id)
      .then((data) => {
        if (active) setProduct(data);
      })
      .catch(() => {
        if (active) setError("We couldn't find this item right now. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [id, requestNumber]);

  function retry() {
    setRequestNumber((number) => number + 1);
  }

  if (loading) return <main className="page-main container"><LoadingState label="Finding the details…" /></main>;
  if (error) return <main className="page-main container"><ErrorState message={error} onRetry={retry} /></main>;
  if (!product || !product.id) return <main className="page-main container"><ErrorState message="That item isn't in our collection." onRetry={() => window.location.assign("/products")} /></main>;

  function addItem() {
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <main className="page-main container detail-page">
      <Link to="/products" className="back-link"><ArrowLeft size={16} /> Back to the collection</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.title} /><span className="detail-image-note">A LITTLE SOMETHING SPECIAL ✳</span></div>
        <div className="detail-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="detail-rating"><span>★</span> {product.rating?.rate} <span className="rating-count">({product.rating?.count} happy shoppers)</span></p>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-description">{product.description}</p>
          <button className="button button-dark add-to-bag" onClick={addItem}>{added ? <><Check size={18} /> Added to your bag</> : <>Add to your bag <ArrowRight size={17} /></>}</button>
          <div className="detail-perks"><div><Truck size={18} /><span>Free shipping over $75</span></div><div><ShieldCheck size={18} /><span>Easy, happy returns</span></div><div><Heart size={18} /><span>Picked with care</span></div></div>
          <div className="detail-footnote"><span>✳</span> The little details make the everyday.</div>
        </div>
      </div>
    </main>
  );
}
