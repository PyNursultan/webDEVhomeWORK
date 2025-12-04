import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <img src="https://media.licdn.com/dms/image/v2/D4D0BAQH307LGHY8eYw/company-logo_200_200/B4DZkUqve2H4Ac-/0/1756988373555/mdigital_it_logo?e=2147483647&v=beta&t=wBjGHYfPuTH91n4tRZ64QA929tdT9dApaie2pkzQGKw" alt="Logo" className="header__logo" />
      <nav className="header__nav">
        <a href="#home" className="header__link">Home</a>
        <a href="#about" className="header__link">About</a>
        <a href="#contact" className="header__link">Contact</a>
      </nav>
      <button className="header__button">Sign In</button>
    </header>
  );
}

export default Header;
