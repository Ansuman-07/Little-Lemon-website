import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Hero banner introducing Little Lemon Chicago with a primary CTA to reserve a table.
 */
function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1 id="hero-heading" className="hero-title">
            Little Lemon
          </h1>
          <p className="hero-subtitle">Chicago</p>
          <p className="hero-description">
            We are a family-owned Mediterranean restaurant, focused on traditional recipes served
            with a modern twist.
          </p>
          <Link to="/booking" className="btn btn-primary" aria-label="Reserve a Table">
            Reserve a Table
          </Link>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-card">
            <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-svg">
              <rect width="320" height="260" rx="16" fill="#3B4D47" />
              <circle cx="160" cy="130" r="82" fill="#EDEFEE" />
              <circle cx="160" cy="130" r="68" fill="#F4CE14" opacity="0.2" />
              <ellipse cx="145" cy="122" rx="28" ry="18" fill="#495E57" />
              <ellipse cx="178" cy="136" rx="26" ry="16" fill="#EE9972" />
              <circle cx="155" cy="145" r="14" fill="#F4CE14" />
              <path d="M120 110 Q160 85 200 110" stroke="#495E57" strokeWidth="4" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
