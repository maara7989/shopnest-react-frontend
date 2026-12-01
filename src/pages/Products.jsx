import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useProducts } from "../hooks/useProducts.js";
import CategoryFilter from "../components/CategoryFilter.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import { ErrorState, LoadingState } from "../components/LoadState.jsx";

export default function Products() {
  const { products, loading, error, retry } = useProducts();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesQuery = product.title.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
    if (sortBy === "price-low") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result.sort((a, b) => b.rating.rate - a.rating.rate);
    return result;
  }, [products, category, query, sortBy]);

  return (
    <main className="page-main container">
      <div className="page-intro"><p className="eyebrow">THE SHOPNEST COLLECTION</p><h1>Good things, <em>all here.</em></h1><p>Take your time. Your next everyday favorite is somewhere in the mix.</p></div>
      {!loading && !error && (
        <div className="shop-toolbar">
          <CategoryFilter categories={categories} activeCategory={category} onChange={setCategory} />
          <div className="shop-controls">
            <label className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a favorite…" aria-label="Search products" /></label>
            <label className="sort-field"><SlidersHorizontal size={15} /><select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label>
          </div>
        </div>
      )}
      {loading && <LoadingState />}
      {error && <ErrorState message={error} onRetry={retry} />}
      {!loading && !error && <><p className="results-count">{filteredProducts.length} {filteredProducts.length === 1 ? "lovely find" : "lovely finds"}</p><ProductGrid products={filteredProducts} /></>}
    </main>
  );
}
