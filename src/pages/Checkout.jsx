import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ChevronRight, CreditCard, CheckCircle } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1); // 1: Details, 2: Shipping, 3: Payment, 4: Success

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="checkout-page container empty-checkout">
        <h2>Your cart is empty</h2>
        <Link to="/shop" className="btn btn-primary">Back to shopping</Link>
      </div>
    );
  }

  const handleNextStep = () => setStep(step + 1);
  const handlePrevStep = () => setStep(step - 1);
  const handlePayment = () => {
    clearCart();
    setStep(4);
  };

  const OrderSummary = () => (
    <div className="order-summary-sidebar">
      <div className="summary-items">
        {cart.map(item => (
          <div key={item.id} className="summary-item">
            <div className="item-img-container">
              <img src={item.image} alt={item.name} />
              <span className="item-qty-badge">{item.quantity}</span>
            </div>
            <div className="item-name-col">
              <h3>{item.name} Candleaf®</h3>
            </div>
            <div className="item-price-col">${item.price}</div>
          </div>
        ))}
      </div>
      <div className="coupon-row">
        <input type="text" placeholder="Coupon code" />
        <button className="btn btn-secondary">Add code</button>
      </div>
      <div className="summary-totals">
        <div className="total-row">
          <span>Subtotal</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>
        <div className="total-row">
          <span>Shipping</span>
          <span>{step > 1 ? 'Free Shipping' : 'Calculated at the next step'}</span>
        </div>
        <div className="total-row final-total">
          <span>Total</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="checkout-page container">
      {step < 4 ? (
        <div className="checkout-layout">
          <div className="checkout-main">
            <header className="checkout-header">
              <Link to="/" className="logo-checkout">Candleaf</Link>
              <nav className="checkout-breadcrumb">
                <Link to="/cart">Cart</Link> <ChevronRight size={14} />
                <span className={step >= 1 ? 'active' : ''}>Details</span> <ChevronRight size={14} />
                <span className={step >= 2 ? 'active' : ''}>Shipping</span> <ChevronRight size={14} />
                <span className={step >= 3 ? 'active' : ''}>Payment</span>
              </nav>
            </header>

            {step === 1 && (
              <div className="checkout-step">
                <div className="form-section">
                  <div className="section-title">
                    <h2>Contact</h2>
                    <p>Do you have an account? <Link to="/login">Login</Link></p>
                  </div>
                  <input type="text" placeholder="Email or mobile phone number" />
                  <label className="checkbox-label">
                    <input type="checkbox" /> Add me to Candleaf newsletter for a 10% discount
                  </label>
                </div>

                <div className="form-section">
                  <h2>Shipping Address</h2>
                  <div className="form-grid">
                    <input type="text" placeholder="Name" />
                    <input type="text" placeholder="Second Name" />
                    <input type="text" placeholder="Address and number" className="full-width" />
                    <input type="text" placeholder="Shipping note (optional)" className="full-width" />
                    <input type="text" placeholder="City" />
                    <input type="text" placeholder="Postal Code" />
                    <select className="full-width">
                      <option>Italy</option>
                    </select>
                  </div>
                  <label className="checkbox-label">
                    <input type="checkbox" /> Save this information for a future fast checkout
                  </label>
                </div>

                <div className="checkout-actions">
                  <Link to="/cart" className="back-link">Back to cart</Link>
                  <button className="btn btn-primary" onClick={handleNextStep}>Go to shipping</button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="checkout-step">
                <div className="info-summary">
                  <div className="summary-row-info">
                    <span>Contact</span>
                    <span>joe.spagnuolo@uxby.com</span>
                    <button className="edit-btn" onClick={() => setStep(1)}>Edit</button>
                  </div>
                  <div className="summary-row-info">
                    <span>Ship to</span>
                    <span>Via Firenze 23, 80100, Campobello di Licata AG, Italia</span>
                    <button className="edit-btn" onClick={() => setStep(1)}>Edit</button>
                  </div>
                </div>

                <div className="form-section">
                  <h2>Shipping method</h2>
                  <div className="shipping-method-option active">
                    <input type="radio" checked readOnly />
                    <div className="method-details">
                      <span>Standard Shipping</span>
                      <span>Free</span>
                    </div>
                  </div>
                </div>

                <div className="checkout-actions">
                  <button className="back-link" onClick={handlePrevStep}>Back to details</button>
                  <button className="btn btn-primary" onClick={handleNextStep}>Go to payment</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="checkout-step">
                 <div className="info-summary">
                  <div className="summary-row-info">
                    <span>Contact</span>
                    <span>joe.spagnuolo@uxby.com</span>
                    <button className="edit-btn" onClick={() => setStep(1)}>Edit</button>
                  </div>
                  <div className="summary-row-info">
                    <span>Ship to</span>
                    <span>Via Firenze 23, 80100, Campobello di Licata AG, Italia</span>
                    <button className="edit-btn" onClick={() => setStep(1)}>Edit</button>
                  </div>
                   <div className="summary-row-info">
                    <span>Method</span>
                    <span>Standard Shipping - FREE</span>
                    <button className="edit-btn" onClick={() => setStep(2)}>Edit</button>
                  </div>
                </div>

                <div className="form-section">
                  <h2>Payment method</h2>
                  <div className="payment-card-form">
                    <div className="card-header-row">
                      <CreditCard size={18} />
                      <span>Credit Card</span>
                    </div>
                    <div className="card-inputs">
                      <input type="text" placeholder="Card Number" className="full-width" />
                      <input type="text" placeholder="Holder Name" className="full-width" />
                      <div className="form-grid">
                        <input type="text" placeholder="Expiration (MM/YY)" />
                        <input type="text" placeholder="CVV" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h2>Billing address</h2>
                  <div className="billing-options">
                    <label className="radio-label">
                      <input type="radio" name="billing" checked readOnly /> Same as the shipping address
                    </label>
                    <label className="radio-label">
                      <input type="radio" name="billing" /> Use a different address for billing
                    </label>
                  </div>
                </div>

                <div className="checkout-actions">
                  <button className="back-link" onClick={handlePrevStep}>Back to shipping</button>
                  <button className="btn btn-primary" onClick={handlePayment}>Pay now</button>
                </div>
              </div>
            )}
          </div>

          <div className="checkout-sidebar">
            <OrderSummary />
          </div>
        </div>
      ) : (
        <div className="success-step container">
          <div className="success-content">
            <CheckCircle size={64} color="#56b280" />
            <h1>Payment Confirmed</h1>
            <p className="order-id">ORDER #2039</p>
            <p>Thank you Joe for buying Candleaf. The nature is grateful to you. Now that your order is confirmed it will be ready to ship in 2 days. Please check your inbox in the future for your order updates.</p>
            <Link to="/shop" className="btn btn-primary">Back to shopping</Link>
            <button className="print-link">Print receipt</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
