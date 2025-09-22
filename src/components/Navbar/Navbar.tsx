import React from 'react';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <header className="container">
      <nav className="navbar">
        <div className="nav-logo gradient-text">Collabflo</div>
        <div className="nav-links">
          <a href="#">How It Works</a>
        </div>
        <button className="btn-gradient">Get Started</button>
      </nav>
    </header>
  );
};

export default Navbar;