import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Semantic footer with navigation links, restaurant contact details, and social links.
 */
function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2 className="footer-logo">LITTLE LEMON</h2>
          <p className="footer-tagline">
            Authentic Mediterranean dining in the heart of Chicago.
          </p>
        </div>

        <div className="footer-col">
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="/#specials">Menu</a></li>
            <li><Link to="/booking">Reservations</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact</h3>
          <address>
            <p>123 Mediterranean Way, Chicago, IL 60601</p>
            <p><a href="tel:+13125550199">(312) 555-0199</a></p>
            <p><a href="mailto:reservations@littlelemon.com">reservations@littlelemon.com</a></p>
          </address>
        </div>

        <div className="footer-col">
          <h3>Hours</h3>
          <p>Mon–Thu: 5:00 PM – 10:00 PM</p>
          <p>Fri–Sun: 5:00 PM – 11:30 PM</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
