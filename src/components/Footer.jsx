import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <Link className="brand footer-brand" to="/">shop<span>nest</span><i>.</i></Link>
          <p>Good things for the everyday.<br />Thoughtfully picked, easy to love.</p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Explore</span>
          <Link to="/products">Shop everything</Link>
          <Link to="/contact">Contact us <ArrowUpRight size={14} /></Link>
        </div>
        <div className="footer-note"><span className="eyebrow">A note from us</span><p>Thanks for making room<br />for the little things.</p><span className="footer-heart">♥</span></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} ShopNest</span><span>Made for the everyday.</span></div>
    </footer>
  );
}
