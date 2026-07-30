import React from 'react';
import '../styles/metrics.css';

export const Metrics = ({ total, todo, inProgress, completed }) => {
  return (
    <div className="metrics-container">
      <div className="metric-card">
        <div>
          <p className="metric-title">Total Issues</p>
          <h3 className="metric-number">{total}</h3>
        </div>
        <div className="metric-icon-box" style={{ background: '#e0e7ff', color: '#6366f1' }}>📋</div>
      </div>

      <div className="metric-card">
        <div>
          <p className="metric-title">To Do</p>
          <h3 className="metric-number">{todo}</h3>
        </div>
        <div className="metric-icon-box" style={{ background: '#fef3c7', color: '#d97706' }}>🕒</div>
      </div>

      <div className="metric-card">
        <div>
          <p className="metric-title">In Progress</p>
          <h3 className="metric-number">{inProgress}</h3>
        </div>
        <div className="metric-icon-box" style={{ background: '#e0f2fe', color: '#0284c7' }}>⚡</div>
      </div>

      <div className="metric-card">
        <div>
          <p className="metric-title">Completed</p>
          <h3 className="metric-number">{completed}</h3>
        </div>
        <div className="metric-icon-box" style={{ background: '#dcfce7', color: '#16a34a' }}>✅</div>
      </div>
    </div>
  );
};

export default Metrics;