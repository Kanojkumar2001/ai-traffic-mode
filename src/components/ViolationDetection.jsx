import React, { useState, useEffect } from 'react';
import './ViolationDetection.css';

const ViolationDetection = () => {
  const [violations, setViolations] = useState([
    {
      id: 1,
      type: 'Red Light Jump',
      vehicle: 'Car',
      time: '14:23:45',
      severity: 'high',
      location: 'Junction A-1'
    },
    {
      id: 2,
      type: 'No Helmet',
      vehicle: 'Motorcycle',
      time: '14:21:32',
      severity: 'medium',
      location: 'Junction B-2'
    },
    {
      id: 3,
      type: 'Wrong Lane',
      vehicle: 'Truck',
      time: '14:19:15',
      severity: 'low',
      location: 'Junction C-3'
    }
  ]);

  const [liveStats, setLiveStats] = useState({
    totalViolations: 127,
    todayViolations: 23,
    detectionRate: 94,
    aiAccuracy: 97
  });

  const [isDetecting, setIsDetecting] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isDetecting && Math.random() < 0.3) {
        const newViolation = {
          id: violations.length + 1,
          type: ['Red Light Jump', 'No Helmet', 'Wrong Lane', 'Over Speed'][Math.floor(Math.random() * 4)],
          vehicle: ['Car', 'Motorcycle', 'Truck', 'Bus'][Math.floor(Math.random() * 4)],
          time: new Date().toLocaleTimeString(),
          severity: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)],
          location: `Junction ${String.fromCharCode(65 + Math.floor(Math.random() * 4))}-${Math.floor(Math.random() * 5) + 1}`
        };
        
        setViolations(prev => [newViolation, ...prev.slice(0, 9)]);
        setLiveStats(prev => ({
          ...prev,
          todayViolations: prev.todayViolations + 1,
          totalViolations: prev.totalViolations + 1
        }));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [violations, isDetecting]);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <div className="violation-detection fade-in">
      <div className="detection-header">
        <h2>AI Violation Detection System</h2>
        <div className="detection-controls">
          <button 
            className={`btn ${isDetecting ? 'btn-danger' : 'btn-success'}`}
            onClick={() => setIsDetecting(!isDetecting)}
          >
            {isDetecting ? '⏹️ Stop Detection' : '▶️ Start Detection'}
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-value">{liveStats.totalViolations}</div>
          <div className="stat-label">Total Violations</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-value">{liveStats.todayViolations}</div>
          <div className="stat-label">Today's Violations</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{liveStats.detectionRate}%</div>
          <div className="stat-label">Detection Rate</div>
        </div>
        <div className="stat-card primary">
          <div className="stat-value">{liveStats.aiAccuracy}%</div>
          <div className="stat-label">AI Accuracy</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Live Camera Feed</h3>
          <div className="camera-feed">
            <div className="video-placeholder">
              <div className="video-overlay">
                <div className="detection-box" style={{ top: '30%', left: '20%' }}>
                  <span className="detection-label">🚗 Car Detected</span>
                </div>
                <div className="detection-box violation" style={{ top: '50%', left: '60%' }}>
                  <span className="detection-label">⚠️ Red Light Jump</span>
                </div>
              </div>
              <div className="camera-info">
                <span>📹 Junction A-1 - Live Feed</span>
                <span className={`recording-indicator ${isDetecting ? 'active' : ''}`}>
                  {isDetecting ? '🔴 RECORDING' : '⏸️ PAUSED'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Recent Violations</h3>
          <div className="violations-list">
            {violations.map(violation => (
              <div key={violation.id} className="violation-item">
                <div className="violation-header">
                  <span 
                    className="severity-indicator"
                    style={{ backgroundColor: getSeverityColor(violation.severity) }}
                  ></span>
                  <span className="violation-type">{violation.type}</span>
                  <span className="violation-time">{violation.time}</span>
                </div>
                <div className="violation-details">
                  <span>🚗 {violation.vehicle}</span>
                  <span>📍 {violation.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Violation Types Distribution</h3>
        <div className="violation-chart">
          <div className="chart-item">
            <span className="chart-label">Red Light Jump</span>
            <div className="chart-bar">
              <div className="chart-fill" style={{ width: '65%', backgroundColor: '#ef4444' }}></div>
              <span className="chart-value">65%</span>
            </div>
          </div>
          <div className="chart-item">
            <span className="chart-label">No Helmet</span>
            <div className="chart-bar">
              <div className="chart-fill" style={{ width: '20%', backgroundColor: '#f59e0b' }}></div>
              <span className="chart-value">20%</span>
            </div>
          </div>
          <div className="chart-item">
            <span className="chart-label">Wrong Lane</span>
            <div className="chart-bar">
              <div className="chart-fill" style={{ width: '10%', backgroundColor: '#8b5cf6' }}></div>
              <span className="chart-value">10%</span>
            </div>
          </div>
          <div className="chart-item">
            <span className="chart-label">Over Speed</span>
            <div className="chart-bar">
              <div className="chart-fill" style={{ width: '5%', backgroundColor: '#06b6d4' }}></div>
              <span className="chart-value">5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViolationDetection;