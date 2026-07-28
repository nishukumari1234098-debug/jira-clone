import React from 'react';
import '../styles/metrics.css';

export const Metrics = ({ total, todo, inProgress, completed }) => {
  return (
    <div className="metrics-container">
      <div className="metric-card">
        <div>
          <p className="metric-title">Sprint Backlog</p>
          <h3 className="metric-number">{total}</h3>
        </div>
        <div className="metric-icon-box" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#c084fc' }}>⚡</div>
      </div>

      <div className="metric-card">
        <div>
          <p className="metric-title">To Do</p>
          <h3 className="metric-number">{todo}</h3>
        </div>
        <div className="metric-icon-box" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>⏳</div>
      </div>

      <div className="metric-card">
        <div>
          <p className="metric-title">In Progress</p>
          <h3 className="metric-number">{inProgress}</h3>
        </div>
        <div className="metric-icon-box" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>🚀</div>
      </div>

      <div className="metric-card">
        <div>
          <p className="metric-title">Completed</p>
          <h3 className="metric-number">{completed}</h3>
        </div>
        <div className="metric-icon-box" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34d399' }}>🔥</div>
      </div>
    </div>
  );
};

export default Metrics;