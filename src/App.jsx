import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import TrafficSimulation from './components/TrafficSimulation';
import ViolationDetection from './components/ViolationDetection';
import LicensePlateRecognition from './components/LicensePlateRecognition';
import EmergencyRouting from './components/EmergencyRouting';
import Analytics from './components/Analytics';
import UrbanPlanning from './components/UrbanPlanning';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('traffic-simulation');

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'traffic-simulation':
        return <TrafficSimulation />;
      case 'violation-detection':
        return <ViolationDetection />;
      case 'license-plate':
        return <LicensePlateRecognition />;
      case 'emergency-routing':
        return <EmergencyRouting />;
      case 'analytics':
        return <Analytics />;
      case 'urban-planning':
        return <UrbanPlanning />;
      default:
        return <TrafficSimulation />;
    }
  };

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="content">
          {renderActiveComponent()}
        </main>
      </div>
    </div>
  );
}

export default App;