import React, { useState, useEffect } from 'react';
import './Analytics.css';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('today');
  const [analyticsData, setAnalyticsData] = useState({
    trafficFlow: [65, 59, 80, 81, 56, 55, 40],
    violationTrends: [23, 45, 32, 67, 49, 38, 52],
    emergencyResponse: [12, 8, 15, 6, 11, 9, 14],
    fuelSavings: [1200, 1450, 980, 1650, 1320, 1180, 1550]
  });

  const [realTimeMetrics, setRealTimeMetrics] = useState({
    currentTraffic: 1247,
    activeJunctions: 25,
    aiEfficiency: 87,
    systemUptime: 99.7
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeMetrics(prev => ({
        ...prev,
        currentTraffic: prev.currentTraffic + Math.floor(Math.random() * 10) - 5,
        aiEfficiency: Math.min(100, Math.max(80, prev.aiEfficiency + (Math.random() - 0.5) * 2))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getDayLabel = (index) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days[index] || '';
  };

  return (
    <div className="analytics fade-in">
      <div className="analytics-header">
        <h2>Traffic Analytics Dashboard</h2>
        <div className="time-range-selector">
          <button 
            className={`range-btn ${timeRange === 'today' ? 'active' : ''}`}
            onClick={() => setTimeRange('today')}
          >
            Today
          </button>
          <button 
            className={`range-btn ${timeRange === 'week' ? 'active' : ''}`}
            onClick={() => setTimeRange('week')}
          >
            This Week
          </button>
          <button 
            className={`range-btn ${timeRange === 'month' ? 'active' : ''}`}
            onClick={() => setTimeRange('month')}
          >
            This Month
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-value">{realTimeMetrics.currentTraffic}</div>
          <div className="stat-label">Current Traffic</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{realTimeMetrics.activeJunctions}</div>
          <div className="stat-label">Active Junctions</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-value">{Math.round(realTimeMetrics.aiEfficiency)}%</div>
          <div className="stat-label">AI Efficiency</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{realTimeMetrics.systemUptime}%</div>
          <div className="stat-label">System Uptime</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Traffic Flow Trends</h3>
          <div className="chart-container">
            <div className="chart">
              {analyticsData.trafficFlow.map((value, index) => (
                <div key={index} className="chart-column">
                  <div 
                    className="column-bar"
                    style={{ 
                      height: `${(value / 100) * 100}%`,
                      backgroundColor: '#3b82f6'
                    }}
                  ></div>
                  <span className="column-label">{getDayLabel(index)}</span>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <span>📊 Daily Traffic Flow (%)</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Violation Detection Trends</h3>
          <div className="chart-container">
            <div className="chart">
              {analyticsData.violationTrends.map((value, index) => (
                <div key={index} className="chart-column">
                  <div 
                    className="column-bar"
                    style={{ 
                      height: `${(value / 80) * 100}%`,
                      backgroundColor: '#ef4444'
                    }}
                  ></div>
                  <span className="column-label">{getDayLabel(index)}</span>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <span>⚠️ Daily Violations Detected</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Emergency Response Performance</h3>
          <div className="chart-container">
            <div className="chart">
              {analyticsData.emergencyResponse.map((value, index) => (
                <div key={index} className="chart-column">
                  <div 
                    className="column-bar"
                    style={{ 
                      height: `${(value / 20) * 100}%`,
                      backgroundColor: '#f59e0b'
                    }}
                  ></div>
                  <span className="column-label">{getDayLabel(index)}</span>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <span>🚨 Emergency Responses (Daily)</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Fuel Savings Impact</h3>
          <div className="chart-container">
            <div className="chart">
              {analyticsData.fuelSavings.map((value, index) => (
                <div key={index} className="chart-column">
                  <div 
                    className="column-bar"
                    style={{ 
                      height: `${(value / 2000) * 100}%`,
                      backgroundColor: '#10b981'
                    }}
                  ></div>
                  <span className="column-label">{getDayLabel(index)}</span>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <span>⛽ Fuel Saved (Liters/Day)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">System Performance Overview</h3>
        <div className="performance-overview">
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
              <h4>User Satisfaction</h4>
              <div className="metric-circle">
                <div className="circle-progress" data-progress="91">
                  <span>91%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;