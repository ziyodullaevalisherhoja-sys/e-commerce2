import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Truck, Minus, Plus } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === parseInt(id));
  
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState('one-time');

  if (!product) return <div className="container">Product not found</div>;

  return (
    <div className="product-detail-page container">
      <div className="product-detail-container">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
          <p className="image-caption">All hand-made with natural soy wax, Candleaf is made for your pleasure moments.</p>
          <div className="shipping-badge">
            <Truck size={16} /> FREE SHIPPING
          </div>
        </div>

        <div className="product-detail-info">
          <h1>{product.name} Candleaf®</h1>
          <div className="price-row">
            <span className="price">${product.price}</span>
          </div>

          <div className="purchase-options">
            <div className="quantity-selector">
              <label>Quantity</label>
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
              </div>
            </div>

            <div className={`purchase-type ${purchaseType === 'one-time' ? 'active' : ''}`} onClick={() => setPurchaseType('one-time')}>
              <input type="radio" checked={purchaseType === 'one-time'} readOnly />
              <div className="type-details">
                <span className="type-title">One time purchase</span>
              </div>
            </div>

            <div className={`purchase-type ${purchaseType === 'subscribe' ? 'active' : ''}`} onClick={() => setPurchaseType('subscribe')}>
              <input type="radio" checked={purchaseType === 'subscribe'} readOnly />
              <div className="type-details">
                <span className="type-title">Subscribe and delivery every 4 weeks</span>
                <p className="type-promo">Subscribe now and get the 10% of discount on every recurring order. The discount will be applied at checkout. <Link to="/details">See details</Link></p>
              </div>
            </div>

            <button className="btn btn-primary add-to-cart-btn" onClick={() => addToCart(product, quantity)}>
              <ShoppingCart size={18} /> + Add to cart
            </button>
          </div>

          <div className="product-specs">
            <div className="spec-item">
              <strong>Wax:</strong> {product.details.wax}
            </div>
            <div className="spec-item">
              <strong>Fragrance:</strong> {product.details.fragrance}
            </div>
            <div className="spec-item">
              <strong>Burning Time:</strong> {product.details.burningTime} <strong>Dimension:</strong> {product.details.dimension} <strong>Weight:</strong> {product.details.weight}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
