import React from 'react';
import { Star } from 'lucide-react';
import './TestimonialCard.css';

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <img src={testimonial.avatar} alt={testimonial.name} className="testimonial-avatar" />
      </div>
      <div className="testimonial-rating">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} fill={i < testimonial.rating ? "#56b280" : "none"} stroke="#56b280" />
        ))}
      </div>
      <p className="testimonial-quote">“{testimonial.quote}”</p>
      <span className="testimonial-name">{testimonial.name}</span>
    </div>
  );
};

export default TestimonialCard;
