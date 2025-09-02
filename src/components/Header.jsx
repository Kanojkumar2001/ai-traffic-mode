import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">🚦</span>
            <h1 className="logo-text">Smart Traffic AI</h1>
          </div>
          <p className="header-subtitle">Emergency Response & Traffic Management System</p>
        </div>
        <div className="header-right">
          <div className="system-status">
            <span className="status-indicator active"></span>
            <span className="status-text">System Online</span>
          </div>
          <div className="current-time" id="current-time">
            {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;