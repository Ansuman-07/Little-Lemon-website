import React from 'react';
import { Link } from 'react-router-dom';

const SPECIALS_DATA = [
  {
    id: 'greek-salad',
    title: 'Greek Salad',
    price: '$12.99',
    description:
      'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    accent: '#495E57',
  },
  {
    id: 'bruschetta',
    title: 'Bruschetta',
    price: '$5.99',
    description:
      'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    accent: '#EE9972',
  },
  {
    id: 'lemon-dessert',
    title: 'Lemon Dessert',
    price: '$5.00',
    description:
      'This comes straight from grandma’s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.',
    accent: '#F4CE14',
  },
];

/**
 * Specials section showcasing Little Lemon's weekly Mediterranean highlights.
 */
function Specials() {
  return (
    <section id="specials" className="specials-section" aria-labelledby="specials-heading">
      <div className="container">
        <div className="specials-header">
          <h2 id="specials-heading" className="section-title">
            This week’s specials!
          </h2>
          <Link to="/booking" className="btn btn-primary" aria-label="Book a table for specials">
            Book a Table
          </Link>
        </div>

        <div className="specials-grid">
          {SPECIALS_DATA.map((item) => (
            <article key={item.id} className="special-card">
              <div className="special-card-banner" style={{ backgroundColor: item.accent }} aria-hidden="true">
                <span className="special-badge">{item.title}</span>
              </div>
              <div className="special-card-body">
                <div className="special-card-top">
                  <h3 className="special-title">{item.title}</h3>
                  <span className="special-price">{item.price}</span>
                </div>
                <p className="special-description">{item.description}</p>
                <Link to="/booking" className="special-cta">
                  Reserve for Dinner &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specials;
