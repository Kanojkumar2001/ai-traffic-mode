import React from 'react';
import './Navigation.css';

const Navigation = ({ activeTab, setActiveTab }) => {
  const navItems = [
    {
      id: 'traffic-simulation',
      label: 'Traffic Simulation',
      icon: '🚦'
    },
    {
      id: 'violation-detection',
      label: 'Violation Detection',
      icon: '⚠️'
    },
    {
      id: 'license-plate',
      label: 'License Plate OCR',
      icon: '🔍'
    },
    {
      id: 'emergency-routing',
      label: 'Emergency Routing',
      icon: '🚨'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: '📊'
    },
    {
      id: 'urban-planning',
      label: 'Urban Planning',
      icon: '🏙️'
    }
  ];

  return (
    <nav className="navigation">
      <div className="nav-header">
        <h3>System Modules</h3>
      </div>
      <ul className="nav-list">
        {navItems.map(item => (
          <li key={item.id}>
            <button
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;