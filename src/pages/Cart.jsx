import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2 } from 'lucide-react';
import './Cart.css';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-page empty-cart container">
        <h2>Your cart is empty</h2>
        <Link to="/shop" className="btn btn-primary">Back to shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <div className="cart-header">
        <h1>Your cart items</h1>
        <Link to="/shop">Back to shopping</Link>
      </div>

      <div className="cart-table">
        <div className="cart-table-header">
          <div className="col-product">Product</div>
          <div className="col-price">Price</div>
          <div className="col-quantity">Quantity</div>
          <div className="col-total">Total</div>
        </div>

        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="col-product">
                <div className="item-info">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h3>{item.name} Candleaf®</h3>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
              <div className="col-price">${item.price}</div>
              <div className="col-quantity">
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button>
                </div>
              </div>
              <div className="col-total">${(item.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="cart-summary">
        <div className="summary-details">
          <div className="summary-row">
            <span>Sub-total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <p className="summary-note">Tax and shipping cost will be calculated later</p>
          <Link to="/checkout" className="btn btn-primary checkout-btn">Check-out</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
