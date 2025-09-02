import React, { useState, useEffect } from 'react';
import './TrafficSimulation.css';

const TrafficSimulation = () => {
  const [isAiMode, setIsAiMode] = useState(true);
  const [simulationData, setSimulationData] = useState({
    avgWaitTime: 45,
    fuelSaved: 75,
    congestionReduction: 60,
    vehiclesProcessed: 1247
  });
  
  const [liveData, setLiveData] = useState({
    northLane: 12,
    southLane: 8,
    eastLane: 15,
    westLane: 6
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => ({
        northLane: Math.max(0, prev.northLane + (Math.random() - 0.5) * 4),
        southLane: Math.max(0, prev.southLane + (Math.random() - 0.5) * 4),
        eastLane: Math.max(0, prev.eastLane + (Math.random() - 0.5) * 4),
        westLane: Math.max(0, prev.westLane + (Math.random() - 0.5) * 4)
      }));

      if (isAiMode) {
        setSimulationData(prev => ({
          ...prev,
          vehiclesProcessed: prev.vehiclesProcessed + Math.floor(Math.random() * 5)
        }));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isAiMode]);

  const toggleSimulationMode = () => {
    setIsAiMode(!isAiMode);
    setSimulationData(prev => ({
      avgWaitTime: isAiMode ? 85 : 45,
      fuelSaved: isAiMode ? 25 : 75,
      congestionReduction: isAiMode ? 20 : 60,
      vehiclesProcessed: prev.vehiclesProcessed
    }));
  };

  return (
    <div className="traffic-simulation fade-in">
      <div className="simulation-header">
        <h2>AI Traffic Signal Optimization</h2>
        <div className="mode-toggle">
          <button 
            className={`toggle-btn ${!isAiMode ? 'active' : ''}`}
            onClick={toggleSimulationMode}
          >
            Fixed Timer
          </button>
          <button 
            className={`toggle-btn ${isAiMode ? 'active' : ''}`}
            onClick={toggleSimulationMode}
          >
            AI Mode
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-value">{simulationData.avgWaitTime}s</div>
          <div className="stat-label">Avg Wait Time</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{simulationData.fuelSaved}%</div>
          <div className="stat-label">Fuel Saved</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-value">{simulationData.congestionReduction}%</div>
          <div className="stat-label">Congestion Reduced</div>
        </div>
        <div className="stat-card primary">
          <div className="stat-value">{simulationData.vehiclesProcessed}</div>
          <div className="stat-label">Vehicles Processed</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Live Traffic Intersection</h3>
          <div className="intersection-container">
            <div className="intersection">
              <div className="lane north">
                <div className="lane-label">North</div>
                <div className="vehicle-count">{Math.round(liveData.northLane)}</div>
                <div className="traffic-light">
                  <div className={`light red ${!isAiMode || liveData.northLane < 10 ? 'active' : ''}`}></div>
                  <div className={`light green ${isAiMode && liveData.northLane >= 10 ? 'active' : ''}`}></div>
                </div>
              </div>
              <div className="lane south">
                <div className="lane-label">South</div>
                <div className="vehicle-count">{Math.round(liveData.southLane)}</div>
                <div className="traffic-light">
                  <div className={`light red ${!isAiMode || liveData.southLane < 10 ? 'active' : ''}`}></div>
                  <div className={`light green ${isAiMode && liveData.southLane >= 10 ? 'active' : ''}`}></div>
                </div>
              </div>
              <div className="lane east">
                <div className="lane-label">East</div>
                <div className="vehicle-count">{Math.round(liveData.eastLane)}</div>
                <div className="traffic-light">
                  <div className={`light red ${!isAiMode || liveData.eastLane < 10 ? 'active' : ''}`}></div>
                  <div className={`light green ${isAiMode && liveData.eastLane >= 10 ? 'active' : ''}`}></div>
                </div>
              </div>
              <div className="lane west">
                <div className="lane-label">West</div>
                <div className="vehicle-count">{Math.round(liveData.westLane)}</div>
                <div className="traffic-light">
                  <div className={`light red ${!isAiMode || liveData.westLane < 10 ? 'active' : ''}`}></div>
                  <div className={`light green ${isAiMode && liveData.westLane >= 10 ? 'active' : ''}`}></div>
                </div>
              </div>
              <div className="intersection-center">
                <span>🚦</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Traffic Density Analysis</h3>
          <div className="density-chart">
            {Object.entries(liveData).map(([lane, count]) => (
              <div key={lane} className="density-bar">
                <span className="lane-name">{lane.replace('Lane', ' Lane')}</span>
                <div className="bar-container">
                  <div 
                    className="bar-fill" 
                    style={{ 
                      width: `${(count / 20) * 100}%`,
                      backgroundColor: count > 12 ? '#ef4444' : count > 8 ? '#f59e0b' : '#10b981'
                    }}
                  ></div>
                  <span className="bar-value">{Math.round(count)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Performance Comparison</h3>
        <div className="comparison-grid">
          <div className="comparison-item">
            <h4>Traditional Fixed Timer</h4>
            <div className="progress-item">
              <span>Wait Time</span>
              <div className="progress-bar">
                <div className="progress-fill danger" style={{ width: '85%' }}></div>
              </div>
              <span>85s avg</span>
            </div>
            <div className="progress-item">
              <span>Efficiency</span>
              <div className="progress-bar">
                <div className="progress-fill warning" style={{ width: '40%' }}></div>
              </div>
              <span>40%</span>
            </div>
          </div>
          
          <div className="comparison-item">
            <h4>AI-Powered System</h4>
            <div className="progress-item">
              <span>Wait Time</span>
              <div className="progress-bar">
                <div className="progress-fill success" style={{ width: '45%' }}></div>
              </div>
              <span>45s avg</span>
            </div>
            <div className="progress-item">
              <span>Efficiency</span>
              <div className="progress-bar">
                <div className="progress-fill success" style={{ width: '85%' }}></div>
              </div>
              <span>85%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficSimulation;