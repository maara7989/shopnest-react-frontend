import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <article className="cart-item">
      <Link className="cart-item-image" to={`/products/${item.id}`}><img src={item.image} alt={item.title} /></Link>
      <div className="cart-item-details">
        <p className="eyebrow">{item.category}</p>
        <Link className="cart-item-title" to={`/products/${item.id}`}>{item.title}</Link>
        <span className="cart-unit-price">${item.price.toFixed(2)} each</span>
        <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
          <button onClick={onDecrement} aria-label="Decrease quantity"><Minus size={14} /></button>
          <span>{item.quantity}</span>
          <button onClick={onIncrement} aria-label="Increase quantity"><Plus size={14} /></button>
        </div>
      </div>
      <div className="cart-item-end">
        <strong>${(item.price * item.quantity).toFixed(2)}</strong>
        <button className="remove-button" onClick={onRemove} aria-label={`Remove ${item.title}`}><Trash2 size={16} /><span>Remove</span></button>
      </div>
    </article>
  );
}
