import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-container">
        <h1>🛍️ MidTerm Shop Admin</h1>
        <nav className="header-nav">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "active-link" : ""}
            end
          >
            Products
          </NavLink>
          <NavLink 
            to="/create" 
            className={({ isActive }) => isActive ? "active-link" : ""}
          >
            Add New
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
