import React from 'react';

const Placeholder = ({ name }) => (
  <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
    <h1>{name} Page</h1>
    <p>This page is under construction.</p>
  </div>
);

export const Shop = () => <Placeholder name="Shop" />;
export const ProductDetail = () => <Placeholder name="Product Detail" />;
export const Cart = () => <Placeholder name="Cart" />;
export const Checkout = () => <Placeholder name="Checkout" />;
export const Profile = () => <Placeholder name="Profile" />;
export const About = () => <Placeholder name="About" />;
export const Contact = () => <Placeholder name="Contact" />;
export const NotFound = () => <Placeholder name="404 Not Found" />;
