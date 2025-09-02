import React, { useState, useEffect } from 'react';
import './LicensePlateRecognition.css';

const LicensePlateRecognition = () => {
  const [ocrResults, setOcrResults] = useState([
    {
      id: 1,
      plateNumber: 'MH-12-AB-1234',
      confidence: 97,
      violationType: 'Red Light Jump',
      timestamp: '2025-01-09 14:23:45',
      location: 'Junction A-1',
      status: 'processed'
    },
    {
      id: 2,
      plateNumber: 'DL-8C-AA-9876',
      confidence: 89,
      violationType: 'No Helmet',
      timestamp: '2025-01-09 14:21:32',
      location: 'Junction B-2',
      status: 'pending'
    },
    {
      id: 3,
      plateNumber: 'KA-05-MN-5555',
      confidence: 92,
      violationType: 'Wrong Lane',
      timestamp: '2025-01-09 14:19:15',
      location: 'Junction C-3',
      status: 'issued'
    }
  ]);

  const [ocrStats, setOcrStats] = useState({
    totalScanned: 1247,
    successRate: 94,
    avgConfidence: 93,
    challansGenerated: 89
  });

  const [selectedPlate, setSelectedPlate] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.4) {
        const newResult = {
          id: ocrResults.length + 1,
          plateNumber: generateRandomPlate(),
          confidence: Math.floor(Math.random() * 20) + 80,
          violationType: ['Red Light Jump', 'No Helmet', 'Wrong Lane', 'Over Speed'][Math.floor(Math.random() * 4)],
          timestamp: new Date().toLocaleString(),
          location: `Junction ${String.fromCharCode(65 + Math.floor(Math.random() * 5))}-${Math.floor(Math.random() * 5) + 1}`,
          status: 'processing'
        };
        
        setOcrResults(prev => [newResult, ...prev.slice(0, 9)]);
        setOcrStats(prev => ({
          ...prev,
          totalScanned: prev.totalScanned + 1
        }));
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [ocrResults]);

  const generateRandomPlate = () => {
    const states = ['MH', 'DL', 'KA', 'TN', 'AP', 'UP'];
    const state = states[Math.floor(Math.random() * states.length)];
    const district = Math.floor(Math.random() * 99) + 1;
    const series = String.fromCharCode(65 + Math.floor(Math.random() * 26)) + String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const number = Math.floor(Math.random() * 9999) + 1000;
    return `${state}-${district.toString().padStart(2, '0')}-${series}-${number}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'processed': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'issued': return '#3b82f6';
      case 'processing': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  return (
    <div className="license-plate-recognition fade-in">
      <div className="ocr-header">
        <h2>License Plate Recognition (OCR)</h2>
        <div className="ocr-info">
          <span className="status active">YOLOv8 + Tesseract Active</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-value">{ocrStats.totalScanned}</div>
          <div className="stat-label">Total Scanned</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{ocrStats.successRate}%</div>
          <div className="stat-label">Success Rate</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-value">{ocrStats.avgConfidence}%</div>
          <div className="stat-label">Avg Confidence</div>
        </div>
        <div className="stat-card primary">
          <div className="stat-value">{ocrStats.challansGenerated}</div>
          <div className="stat-label">Challans Generated</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">OCR Processing Results</h3>
          <div className="ocr-results">
            {ocrResults.map(result => (
              <div 
                key={result.id} 
                className={`ocr-item ${selectedPlate === result.id ? 'selected' : ''}`}
                onClick={() => setSelectedPlate(result.id)}
              >
                <div className="ocr-plate">
                  <div className="plate-number">{result.plateNumber}</div>
                  <div className="confidence-badge">
                    {result.confidence}% confidence
                  </div>
                </div>
                <div className="ocr-details">
                  <div className="detail-row">
                    <span>🚨 {result.violationType}</span>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(result.status) }}
                    >
                      {result.status}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span>📍 {result.location}</span>
                    <span>🕒 {result.timestamp.split(' ')[1]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">OCR Analysis Dashboard</h3>
          <div className="ocr-analysis">
            <div className="analysis-section">
              <h4>Recognition Accuracy by State</h4>
              <div className="accuracy-chart">
                <div className="accuracy-item">
                  <span>Maharashtra (MH)</span>
                  <div className="accuracy-bar">
                    <div className="accuracy-fill" style={{ width: '95%' }}></div>
                    <span>95%</span>
                  </div>
                </div>
                <div className="accuracy-item">
                  <span>Delhi (DL)</span>
                  <div className="accuracy-bar">
                    <div className="accuracy-fill" style={{ width: '92%' }}></div>
                    <span>92%</span>
                  </div>
                </div>
                <div className="accuracy-item">
                  <span>Karnataka (KA)</span>
                  <div className="accuracy-bar">
                    <div className="accuracy-fill" style={{ width: '88%' }}></div>
                    <span>88%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="analysis-section">
              <h4>Processing Performance</h4>
              <div className="performance-metrics">
                <div className="metric">
                  <span className="metric-label">Avg Processing Time</span>
                  <span className="metric-value">1.2s</span>
                </div>
                <div className="metric">
                  <span className="metric-label">False Positives</span>
                  <span className="metric-value">3.2%</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Character Accuracy</span>
                  <span className="metric-value">97.8%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LicensePlateRecognition;