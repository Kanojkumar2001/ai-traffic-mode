import React, { useState, useEffect } from 'react';
import './EmergencyRouting.css';

const EmergencyRouting = () => {
  const [activeEmergency, setActiveEmergency] = useState(null);
  const [emergencyVehicles, setEmergencyVehicles] = useState([
    {
      id: 1,
      type: 'Ambulance',
      callSign: 'AMB-001',
      priority: 'critical',
      eta: '4.2 min',
      distance: '2.1 km',
      status: 'en-route'
    },
    {
      id: 2,
      type: 'Fire Truck',
      callSign: 'FIRE-205',
      priority: 'high',
      eta: '6.8 min',
      distance: '3.5 km',
      status: 'dispatched'
    },
    {
      id: 3,
      type: 'Police',
      callSign: 'POL-789',
      priority: 'medium',
      eta: '8.1 min',
      distance: '4.2 km',
      status: 'responding'
    }
  ]);

  const [routeOptimization, setRouteOptimization] = useState({
    optimizedSignals: 12,
    timesSaved: 187,
    avgResponseImprovement: 68,
    livesImpact: 15
  });

  const [signalStatus, setSignalStatus] = useState({
    'Junction A-1': 'green',
    'Junction B-2': 'red',
    'Junction C-3': 'green',
    'Junction D-4': 'red',
    'Junction E-5': 'yellow'
  });

  useEffect(() => {
    const interval = setInterval(() => {
      if (activeEmergency) {
        setRouteOptimization(prev => ({
          ...prev,
          optimizedSignals: prev.optimizedSignals + Math.floor(Math.random() * 3),
          timesSaved: prev.timesSaved + Math.floor(Math.random() * 10)
        }));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [activeEmergency]);

  const triggerEmergencyRoute = (vehicle) => {
    setActiveEmergency(vehicle);
    // Simulate signal optimization for emergency route
    setSignalStatus({
      'Junction A-1': 'green',
      'Junction B-2': 'green', 
      'Junction C-3': 'green',
      'Junction D-4': 'yellow',
      'Junction E-5': 'red'
    });
  };

  const clearEmergencyRoute = () => {
    setActiveEmergency(null);
    setSignalStatus({
      'Junction A-1': 'red',
      'Junction B-2': 'green',
      'Junction C-3': 'red',
      'Junction D-4': 'green',
      'Junction E-5': 'yellow'
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return '#ef4444';
      case 'high': return '#f59e0b';
      case 'medium': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const getSignalColor = (status) => {
    switch (status) {
      case 'green': return '#10b981';
      case 'yellow': return '#f59e0b';
      case 'red': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="emergency-routing fade-in">
      <div className="routing-header">
        <h2>Emergency Vehicle Routing</h2>
        <div className="emergency-status">
          {activeEmergency ? (
            <span className="status danger pulse">
              🚨 Emergency Active: {activeEmergency.callSign}
            </span>
          ) : (
            <span className="status success">✅ No Active Emergencies</span>
          )}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card danger">
          <div className="stat-value">{routeOptimization.optimizedSignals}</div>
          <div className="stat-label">Signals Optimized</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{routeOptimization.timesSaved}s</div>
          <div className="stat-label">Total Time Saved</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-value">{routeOptimization.avgResponseImprovement}%</div>
          <div className="stat-label">Response Improvement</div>
        </div>
        <div className="stat-card primary">
          <div className="stat-value">{routeOptimization.livesImpact}</div>
          <div className="stat-label">Lives Potentially Saved</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Active Emergency Vehicles</h3>
          <div className="emergency-vehicles">
            {emergencyVehicles.map(vehicle => (
              <div key={vehicle.id} className="emergency-item">
                <div className="vehicle-header">
                  <div className="vehicle-info">
                    <span className="vehicle-icon">
                      {vehicle.type === 'Ambulance' ? '🚑' : 
                       vehicle.type === 'Fire Truck' ? '🚒' : '🚓'}
                    </span>
                    <div>
                      <div className="vehicle-type">{vehicle.type}</div>
                      <div className="call-sign">{vehicle.callSign}</div>
                    </div>
                  </div>
                  <div 
                    className="priority-badge"
                    style={{ backgroundColor: getPriorityColor(vehicle.priority) }}
                  >
                    {vehicle.priority}
                  </div>
                </div>
                
                <div className="vehicle-metrics">
                  <div className="metric">
                    <span>⏱️ ETA:</span>
                    <span>{vehicle.eta}</span>
                  </div>
                  <div className="metric">
                    <span>📍 Distance:</span>
                    <span>{vehicle.distance}</span>
                  </div>
                  <div className="metric">
                    <span>📊 Status:</span>
                    <span className="status-text">{vehicle.status}</span>
                  </div>
                </div>

                <div className="vehicle-actions">
                  <button 
                    className="btn btn-danger"
                    onClick={() => triggerEmergencyRoute(vehicle)}
                    disabled={activeEmergency && activeEmergency.id !== vehicle.id}
                  >
                    🚨 Priority Route
                  </button>
                  {activeEmergency && activeEmergency.id === vehicle.id && (
                    <button 
                      className="btn btn-primary"
                      onClick={clearEmergencyRoute}
                    >
                      ✅ Clear Route
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Signal Control Map</h3>
          <div className="signal-map">
            <div className="map-container">
              {Object.entries(signalStatus).map(([junction, status]) => (
                <div key={junction} className="signal-junction">
                  <div className="junction-name">{junction}</div>
                  <div className="junction-light">
                    <div 
                      className={`signal-indicator ${status}`}
                      style={{ backgroundColor: getSignalColor(status) }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            {activeEmergency && (
              <div className="route-overlay">
                <div className="emergency-path">
                  <div className="path-start">🏥 Hospital</div>
                  <div className="path-line"></div>
                  <div className="path-end">🚨 Emergency</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Emergency Response Analytics</h3>
        <div className="response-analytics">
          <div className="analytics-grid">
            <div className="analytics-item">
              <h4>Response Time Comparison</h4>
              <div className="comparison-bars">
                <div className="bar-row">
                  <span>Without AI</span>
                  <div className="comparison-bar">
                    <div className="bar-fill danger" style={{ width: '85%' }}></div>
                    <span>12.5 min</span>
                  </div>
                </div>
                <div className="bar-row">
                  <span>With AI</span>
                  <div className="comparison-bar">
                    <div className="bar-fill success" style={{ width: '35%' }}></div>
                    <span>4.2 min</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="analytics-item">
              <h4>Emergency Types Handled</h4>
              <div className="emergency-types">
                <div className="type-stat">
                  <span>🚑 Medical</span>
                  <span>67%</span>
                </div>
                <div className="type-stat">
                  <span>🚒 Fire</span>
                  <span>18%</span>
                </div>
                <div className="type-stat">
                  <span>🚓 Police</span>
                  <span>15%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyRouting;