import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="logo-footer">
              <Leaf color="#56b280" fill="#56b280" size={30} />
              <span>Candleaf</span>
            </Link>
            <p>Your natural candle made for your home and for your wellness.</p>
          </div>
          
          <div className="footer-links-group">
            <div className="footer-column">
              <h3>Discovery</h3>
              <ul>
                <li><Link to="/new-season">New season</Link></li>
                <li><Link to="/most-searched">Most searched</Link></li>
                <li><Link to="/most-sold">Most sold</Link></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>About</h3>
              <ul>
                <li><Link to="/help">Help</Link></li>
                <li><Link to="/shipping">Shipping</Link></li>
                <li><Link to="/affiliate">Affiliate</Link></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Info</h3>
              <ul>
                <li><Link to="/contact">Contact us</Link></li>
                <li><Link to="/privacy">Privacy Policies</Link></li>
                <li><Link to="/terms">Terms & Conditions</Link></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© Candleaf All Rights Reserved.</p>
          <p>Designed with ❤️ by uixby</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
