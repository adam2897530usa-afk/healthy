import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChefHat } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar">
      <nav className="navbar-container">
        <Link to="/" className="navbar-brand">
          <ChefHat className="w-8 h-8" />
          <span>Healthy Bites</span>
        </Link>
        <ul className="navbar-nav">
          <li>
            <Link 
              to="/" 
              className={`navbar-link ${isActive('/') ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/meals" 
              className={`navbar-link ${isActive('/meals') ? 'active' : ''}`}
            >
              식단관리
            </Link>
          </li>
          <li>
            <Link 
              to="/tips" 
              className={`navbar-link ${isActive('/tips') ? 'active' : ''}`}
            >
              건강 팁
            </Link>
          </li>
          <li>
            <Link 
              to="/about" 
              className={`navbar-link ${isActive('/about') ? 'active' : ''}`}
            >
              About
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;