import React, { useState } from 'react';
import './UrbanPlanning.css';

const UrbanPlanning = () => {
  const [selectedView, setSelectedView] = useState('heatmap');
  
  const planningData = {
    busiestIntersections: [
      { name: 'MG Road & Brigade Road', vehicles: 2847, congestionLevel: 'high', efficiency: 67 },
      { name: 'Commercial Street Junction', vehicles: 2134, congestionLevel: 'medium', efficiency: 74 },
      { name: 'Residency Road Cross', vehicles: 1892, congestionLevel: 'medium', efficiency: 81 },
      { name: 'Airport Road Signal', vehicles: 1654, congestionLevel: 'low', efficiency: 89 },
      { name: 'Electronic City Gate', vehicles: 1423, congestionLevel: 'low', efficiency: 92 }
    ],
    accidentProneZones: [
      { area: 'Outer Ring Road - Marathahalli', accidents: 23, riskLevel: 'critical', improvement: '+12%' },
      { area: 'Hosur Road - Bommanahalli', accidents: 18, riskLevel: 'high', improvement: '+8%' },
      { area: 'Whitefield - ITPL Main', accidents: 14, riskLevel: 'medium', improvement: '+15%' },
      { area: 'Koramangala - Forum Mall', accidents: 11, riskLevel: 'medium', improvement: '+22%' },
      { area: 'Indiranagar - 100 Feet Road', accidents: 8, riskLevel: 'low', improvement: '+35%' }
    ]
  };

  const [cityMetrics, setCityMetrics] = useState({
    totalIntersections: 284,
    optimizedJunctions: 187,
    trafficFlowImprovement: 43,
    accidentReduction: 28
  });

  const getCongestionColor = (level) => {
    switch (level) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'critical': return '#dc2626';
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <div className="urban-planning fade-in">
      <div className="planning-header">
        <h2>Urban Planning Analytics</h2>
        <div className="view-selector">
          <button 
            className={`view-btn ${selectedView === 'heatmap' ? 'active' : ''}`}
            onClick={() => setSelectedView('heatmap')}
          >
            🗺️ Heatmap
          </button>
          <button 
            className={`view-btn ${selectedView === 'trends' ? 'active' : ''}`}
            onClick={() => setSelectedView('trends')}
          >
            📈 Trends
          </button>
          <button 
            className={`view-btn ${selectedView === 'insights' ? 'active' : ''}`}
            onClick={() => setSelectedView('insights')}
          >
            💡 Insights
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-value">{cityMetrics.totalIntersections}</div>
          <div className="stat-label">Total Intersections</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{cityMetrics.optimizedJunctions}</div>
          <div className="stat-label">AI Optimized</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-value">{cityMetrics.trafficFlowImprovement}%</div>
          <div className="stat-label">Flow Improvement</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{cityMetrics.accidentReduction}%</div>
          <div className="stat-label">Accident Reduction</div>
        </div>
      </div>

      {selectedView === 'heatmap' && (
        <div className="grid grid-2">
          <div className="card">
            <h3 className="card-title">Traffic Congestion Heatmap</h3>
            <div className="heatmap-container">
              <div className="city-grid">
                {Array.from({ length: 40 }, (_, index) => (
                  <div 
                    key={index} 
                    className="grid-cell"
                    style={{ 
                      backgroundColor: `hsl(${Math.random() * 120}, 70%, ${60 + Math.random() * 30}%)`,
                      opacity: 0.3 + Math.random() * 0.7
                    }}
                  ></div>
                ))}
              </div>
              <div className="heatmap-legend">
                <span>Low Traffic</span>
                <div className="legend-gradient"></div>
                <span>High Traffic</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">Busiest Intersections</h3>
            <div className="intersections-list">
              {planningData.busiestIntersections.map((intersection, index) => (
                <div key={index} className="intersection-item">
                  <div className="intersection-header">
                    <span className="intersection-name">{intersection.name}</span>
                    <span 
                      className="congestion-indicator"
                      style={{ backgroundColor: getCongestionColor(intersection.congestionLevel) }}
                    >
                      {intersection.congestionLevel}
                    </span>
                  </div>
                  <div className="intersection-metrics">
                    <div className="metric">
                      <span>🚗 Vehicles/Day:</span>
                      <span>{intersection.vehicles.toLocaleString()}</span>
                    </div>
                    <div className="metric">
                      <span>⚡ Efficiency:</span>
                      <span>{intersection.efficiency}%</span>
                    </div>
                  </div>
                  <div className="efficiency-bar">
                    <div 
                      className="efficiency-fill"
                      style={{ 
                        width: `${intersection.efficiency}%`,
                        backgroundColor: intersection.efficiency > 80 ? '#10b981' : 
                                      intersection.efficiency > 60 ? '#f59e0b' : '#ef4444'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedView === 'trends' && (
        <div className="grid grid-2">
          <div className="card">
            <h3 className="card-title">Accident-Prone Zones</h3>
            <div className="accident-zones">
              {planningData.accidentProneZones.map((zone, index) => (
                <div key={index} className="zone-item">
                  <div className="zone-header">
                    <span className="zone-name">{zone.area}</span>
                    <span 
                      className="risk-badge"
                      style={{ backgroundColor: getRiskColor(zone.riskLevel) }}
                    >
                      {zone.riskLevel}
                    </span>
                  </div>
                  <div className="zone-metrics">
                    <div className="zone-metric">
                      <span>🚨 Accidents (Monthly):</span>
                      <span>{zone.accidents}</span>
                    </div>
                    <div className="zone-metric">
                      <span>📈 Safety Improvement:</span>
                      <span className="improvement-value">{zone.improvement}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">Policy Impact Simulation</h3>
            <div className="policy-simulation">
              <div className="simulation-scenario">
                <h4>Scenario: Implement AI Traffic Control City-wide</h4>
                <div className="scenario-results">
                  <div className="result-item">
                    <span className="result-icon">⏱️</span>
                    <div className="result-details">
                      <span className="result-label">Average Commute Time</span>
                      <span className="result-value">-32% reduction</span>
                    </div>
                  </div>
                  <div className="result-item">
                    <span className="result-icon">⛽</span>
                    <div className="result-details">
                      <span className="result-label">Fuel Consumption</span>
                      <span className="result-value">-28% reduction</span>
                    </div>
                  </div>
                  <div className="result-item">
                    <span className="result-icon">🌱</span>
                    <div className="result-details">
                      <span className="result-label">CO2 Emissions</span>
                      <span className="result-value">-35% reduction</span>
                    </div>
                  </div>
                  <div className="result-item">
                    <span className="result-icon">💰</span>
                    <div className="result-details">
                      <span className="result-label">Economic Impact</span>
                      <span className="result-value">+₹2.4Cr savings/year</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedView === 'insights' && (
        <div className="card">
          <h3 className="card-title">AI-Driven Urban Planning Insights</h3>
          <div className="insights-grid">
            <div className="insight-card">
              <div className="insight-icon">🚦</div>
              <h4>Signal Optimization</h4>
              <p>AI analysis suggests implementing adaptive signals at 47 additional intersections could reduce city-wide congestion by 23%.</p>
              <div className="insight-impact">
                <span>Expected Impact: High</span>
                <span>Implementation Cost: Medium</span>
              </div>
            </div>

            <div className="insight-card">
              <div className="insight-icon">🛣️</div>
              <h4>Infrastructure Planning</h4>
              <p>Data indicates that adding dedicated emergency lanes on 5 major arterial roads could improve emergency response times by 45%.</p>
              <div className="insight-impact">
                <span>Expected Impact: Critical</span>
                <span>Implementation Cost: High</span>
              </div>
            </div>

            <div className="insight-card">
              <div className="insight-icon">📱</div>
              <h4>Smart City Integration</h4>
              <p>Integration with mobile apps for real-time traffic updates could reduce route planning time by 60% and improve citizen satisfaction.</p>
              <div className="insight-impact">
                <span>Expected Impact: Medium</span>
                <span>Implementation Cost: Low</span>
              </div>
            </div>

            <div className="insight-card">
              <div className="insight-icon">🚨</div>
              <h4>Emergency Preparedness</h4>
              <p>Installing AI-powered emergency detection systems at hospitals and fire stations could reduce response deployment time by 2.3 minutes.</p>
              <div className="insight-impact">
                <span>Expected Impact: High</span>
                <span>Implementation Cost: Medium</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="performance-overview">
        <h4>System Performance Metrics</h4>
        <div className="performance-grid">
          <div className="performance-metric">
            <h4>AI Model Accuracy</h4>
            <div className="metric-circle">
              <div className="circle-progress" data-progress="97">
                <span>97%</span>
              </div>
            </div>
          </div>
          <div className="performance-metric">
            <h4>Detection Speed</h4>
            <div className="metric-circle">
              <div className="circle-progress" data-progress="94">
                <span>94%</span>
              </div>
            </div>
          </div>
          <div className="performance-metric">
            <h4>System Reliability</h4>
            <div className="metric-circle">
              <div className="circle-progress" data-progress="99">
                <span>99%</span>
              </div>
            </div>
          </div>
          <div className="performance-metric">
            <h4>Cost Effectiveness</h4>
            <div className="metric-circle">
              <div className="circle-progress" data-progress="91">
                <span>91%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UrbanPlanning;