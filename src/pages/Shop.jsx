import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Shop.css';

const Shop = () => {
  return (
    <div className="shop-page container">
      <div className="section-header">
        <h1>All Products</h1>
        <p>Order it for you or for your beloved ones</p>
      </div>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Shop;
