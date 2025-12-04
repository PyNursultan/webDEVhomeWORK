import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <nav className="footer__nav">
        <a href="#privacy" className="footer__link">Privacy</a>
        <a href="#terms" className="footer__link">Terms</a>
        <a href="#social" className="footer__link">Follow Us</a>
      </nav>
    </footer>
  );
}

export default Footer;
