import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

/**
 * Header component with Little Lemon brand logo and responsive primary navigation.
 * Uses semantic <header> and <nav> landmarks with ARIA attributes.
 */
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo-link" aria-label="Little Lemon Home" onClick={closeMenu}>
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="20" cy="20" r="19" fill="#F4CE14" stroke="#495E57" strokeWidth="2" />
            <ellipse cx="20" cy="20" rx="10" ry="13" transform="rotate(-25 20 20)" fill="#FFFDF5" />
            <path d="M20 7C22 4 26 4 28 6C25 8 22 8 20 7Z" fill="#495E57" />
          </svg>
          <span className="logo-text">LITTLE LEMON</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={toggleMenu}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <nav
          id="primary-navigation"
          className={`primary-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary Navigation"
        >
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <a href="/#specials" className="nav-link" onClick={closeMenu}>
                Menu
              </a>
            </li>
            <li>
              <NavLink to="/booking" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
                Reservations
              </NavLink>
            </li>
            <li>
              <a href="/#contact" className="nav-link" onClick={closeMenu}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
