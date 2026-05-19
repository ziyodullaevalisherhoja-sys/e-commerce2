import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import TestimonialCard from '../components/TestimonialCard';
import { products } from '../data/products';
import { CheckCircle } from 'lucide-react';
import './Home.css';

const Home = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Luisa',
      quote: 'I love it! No more air fresheners',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?u=luisa'
    },
    {
      id: 2,
      name: 'Edoardo',
      quote: 'Raccomended for everyone',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?u=edoardo'
    },
    {
      id: 3,
      name: 'Mart',
      quote: 'Looks very natural, the smell is awesome',
      rating: 4,
      avatar: 'https://i.pravatar.cc/150?u=mart'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: "url('/images/bg-image.png')" }}>
        <div className="hero-content">
          <div className="hero-card">
            <span className="hero-icon">🌱</span>
            <h1>The nature candle</h1>
            <p>All handmade with natural soy wax, Candleaf is a companion for all your pleasure moments</p>
            <Link to="/shop" className="btn btn-primary">Discovery our collection</Link>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section container">
        <div className="section-header">
          <h2>Products</h2>
          <p>Order it for you or for your beloved ones</p>
        </div>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container features-container">
          <div className="features-text">
            <h2>Clean and fragrant soy wax</h2>
            <p className="features-subtitle">Made for your home and for your wellness</p>
            <ul className="features-list">
              <li><CheckCircle size={18} /> <strong>Eco-sustainable:</strong> All recyclable materials, 0% CO2 emissions</li>
              <li><CheckCircle size={18} /> <strong>Hypoallergenic:</strong> 100% natural, human friendly ingredients</li>
              <li><CheckCircle size={18} /> <strong>Handmade:</strong> All candles are craftly made with love</li>
              <li><CheckCircle size={18} /> <strong>Long burning:</strong> No more waste. Created for last long.</li>
            </ul>
            <Link to="/about" className="btn btn-primary">Learn more</Link>
          </div>
          <div className="features-image">
            <img src="/images/soy-wax.png" alt="Soy wax candles" />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Testimonials</h2>
            <p>Some quotes from our happy customers</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(t => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Section */}
      <section className="popular-section container">
        <div className="section-header">
          <h2>Popular</h2>
          <p>Our top selling product that you may like</p>
        </div>
        <div className="products-grid">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
