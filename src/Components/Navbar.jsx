// src/components/Navbar.jsx

import React from 'react';
import './Navbar.css'; // Import the styles we just created

const Navbar = () => {
  return (
    <nav className="navbar">
      
      {/* Logo on the left. It links to the top (hero) */}
      <div className="navbar-logo">
        <a href="#hero">V Films</a> 
      </div>
      
      {/* Links on the right */}
      <ul className="navbar-links">
        <li>
          <a href="#hero">Hero</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#services">Services</a>
        </li>
        <li>
          <a href="#portfolio">Portfolio</a>
        </li>
        <li>
          {/* This is the link you wanted! */}
          <a href="#contact">Contact</a>
        </li>
      </ul>
      
    </nav>
  );
};

export default Navbar;