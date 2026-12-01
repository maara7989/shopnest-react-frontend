import { ArrowRight, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import CartItem from "../components/CartItem.jsx";

const TAX_RATE = 0.08;
const FREE_SHIPPING_MINIMUM = 75;

export default function Cart() {
  const { cart, increment, decrement, removeFromCart } = useCart();
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MINIMUM ? 0 : 7.99;
  const total = subtotal + tax + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_MINIMUM - subtotal);

  return (
    <main className="page-main container cart-page">
      <div className="page-intro cart-intro"><p className="eyebrow">YOUR LITTLE FINDS</p><h1>Your bag, <em>your call.</em></h1><p>Take another look. The good stuff isn't going anywhere.</p></div>
      {cart.length === 0 ? (
        <div className="empty-cart"><div className="empty-cart-icon"><ShoppingBag size={27} /></div><h2>Nothing in your bag <em>just yet.</em></h2><p>There's something lovely out there with your name on it.</p><Link to="/products" className="button button-dark">Find your favorite <ArrowRight size={16} /></Link></div>
      ) : (
        <div className="cart-layout">
          <section className="cart-list" aria-label="Items in your bag">
            <div className="cart-list-heading"><span>YOUR ITEMS <i>({cart.reduce((sum, item) => sum + item.quantity, 0)})</i></span><Link to="/products">Keep browsing <ArrowRight size={14} /></Link></div>
            {cart.map((item) => <CartItem key={item.id} item={item} onIncrement={() => increment(item.id)} onDecrement={() => decrement(item.id)} onRemove={() => removeFromCart(item.id)} />)}
          </section>
          <aside className="order-summary">
            <p className="eyebrow">THE BORING (BUT USEFUL) BIT</p><h2>Order summary</h2>
            {remainingForFreeShipping > 0 && <div className="shipping-nudge">You're <strong>${remainingForFreeShipping.toFixed(2)}</strong> away from free shipping. <span className="shipping-progress"><i style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_MINIMUM) * 100)}%` }} /></span></div>}
            <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? "On us" : `$${shipping.toFixed(2)}`}</span></div>
            <div className="summary-row"><span>Estimated tax <small>(8%)</small></span><span>${tax.toFixed(2)}</span></div>
            <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
            <button className="button button-dark checkout-button" onClick={() => setCheckoutMessage("Checkout is a preview and will be available once the ShopNest store backend is connected.")}>Continue to checkout <ArrowRight size={17} /></button>
            {checkoutMessage && <p className="checkout-message" role="status">{checkoutMessage}</p>}
            <p className="checkout-note">Taxes are an estimate. Shipping is on us over $75.</p>
          </aside>
        </div>
      )}
    </main>
  );
}
