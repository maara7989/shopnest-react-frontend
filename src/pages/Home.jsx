import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts.js";
import ProductGrid from "../components/ProductGrid.jsx";
import { ErrorState, LoadingState } from "../components/LoadState.jsx";

export default function Home() {
  const { products, loading, error, retry } = useProducts();
  const featured = products.slice(0, 4);

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="kicker-line" /> A LITTLE MORE YOU, EVERY DAY</div>
          <h1>Find your<br /><em>everyday</em><br />favorite.</h1>
          <p>Useful things. Lovely details. The kind of finds that make an ordinary day feel a little more special.</p>
          <Link to="/products" className="button button-dark">Meet your next favorite <ArrowRight size={17} /></Link>
          <div className="hero-scroll"><ArrowDown size={15} /> GOOD THINGS, JUST A LITTLE FURTHER</div>
        </div>
        <div className="hero-art">
          <div className="hero-art-bg" />
          <img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1100&q=85" alt="A thoughtfully styled home with warm details" />
          <div className="hero-sticker"><Sparkles size={16} /><span>Picked<br />with care</span></div>
          <div className="hero-image-caption"><span>THE EVERYDAY EDIT</span><span>01 / 04</span></div>
        </div>
      </section>

      <section className="promise-strip">
        <span>GOOD DESIGN, NO FUSS</span><i>✳</i><span>CURATED FOR REAL LIFE</span><i>✳</i><span>A LITTLE JOY IN EVERY ORDER</span><i>✳</i><span>GOOD DESIGN, NO FUSS</span>
      </section>

      <section className="section container featured-section">
        <div className="section-heading">
          <div><p className="eyebrow">A FEW THINGS WE LOVE</p><h2>Nice to meet <em>you.</em></h2></div>
          <Link className="text-link" to="/products">See everything <ArrowRight size={16} /></Link>
        </div>
        {loading && <LoadingState />}
        {error && <ErrorState message={error} onRetry={retry} />}
        {!loading && !error && <ProductGrid products={featured} />}
      </section>

      <section className="little-note">
        <div className="little-note-mark">✳</div>
        <p className="eyebrow">THE SHOPNEST WAY</p>
        <h2>Less scrolling.<br /><em>More loving</em> what you find.</h2>
        <p>We look for pieces that feel good to use, easy to live with, and lovely to look at. That's the whole idea.</p>
        <Link className="text-link" to="/contact">Get to know us <ArrowRight size={16} /></Link>
      </section>

      <section className="bottom-cta container">
        <div><p className="eyebrow">YOUR NEXT LITTLE JOY IS HERE</p><h2>Come on in.</h2></div>
        <Link to="/products" className="button button-light">Shop the collection <ArrowRight size={17} /></Link>
        <span className="bottom-cta-spark">✳</span>
      </section>
    </main>
  );
}
