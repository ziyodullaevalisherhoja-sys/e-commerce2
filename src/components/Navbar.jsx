import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, ChevronDown, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          <Leaf color="#56b280" fill="#56b280" size={24} />
          <span>Candleaf</span>
        </Link>

        <ul className="nav-links">
          <li className="dropdown">
            <Link to="/shop">
              Discovery <ChevronDown size={16} />
            </Link>
          </li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact us</Link></li>
        </ul>

        <div className="nav-icons">
          <Link to="/profile"><User size={20} /></Link>
          <Link to="/cart" className="cart-icon">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
