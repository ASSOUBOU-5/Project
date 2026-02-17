import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-name">
        <h1>ASSOUBOU JEAN</h1>
        <p>Développeur Web / Freelance</p>
      </div>
      <nav className="header-nav">
        <ul>
          <li>
            <a href="#about" className="nav-link">
              À propos
            </a>
          </li>
          <li>
            <a href="#projects" className="nav-link">
              Projets
            </a>
          </li>
          <li>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;

