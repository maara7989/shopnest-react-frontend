import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products }) {
  if (!products.length) {
    return <div className="empty-results"><span className="empty-icon">✳</span><h3>No pieces found</h3><p>Try another category or search term.</p></div>;
  }
  return <div className="product-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index % 8} />)}</div>;
}
