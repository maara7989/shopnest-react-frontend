import { Link, NavLink } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <>
      <div className="announcement">
        A little something for your everyday <span>— free shipping over $75</span>
      </div>
      <header className="site-header">
        <div className="header-inner container">
          <Link className="brand" to="/" aria-label="ShopNest home">
            shop<span>nest</span><i>.</i>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/products">Shop all</NavLink>
            <NavLink to="/contact">Our story</NavLink>
          </nav>
          <div className="header-actions">
            <Link to="/contact" className="header-contact">Need help? <ArrowRight size={14} /></Link>
            <Link to="/cart" className="cart-link" aria-label={`Shopping bag, ${itemCount} items`}>
              <ShoppingBag size={20} strokeWidth={1.7} />
              <span>Bag</span>
              <span className="cart-count">{itemCount}</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
