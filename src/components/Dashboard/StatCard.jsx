import React from 'react';
import { Link } from 'react-router-dom';
import './StatCard.css';

const StatCard = ({ title, value, icon, color, trend, link }) => {
  return (
    <div className="stat-card card">
      <div className="stat-header">
        <div className="stat-icon" style={{ backgroundColor: `${color}20`, color: color }}>
          <i className={icon}></i>
        </div>
        <div className="stat-trend">
          <span style={{ color: trend.startsWith('+') ? '#28a745' : '#dc3545' }}>
            <i className={`fas fa-arrow-${trend.startsWith('+') ? 'up' : 'down'}`}></i>
            {trend}
          </span>
        </div>
      </div>
      
      <div className="stat-content">
        <h3 className="stat-value">{value}</h3>
        <p className="stat-title">{title}</p>
      </div>
      
      {link && (
        <div className="stat-footer">
          <Link to={link} className="stat-link">
            View details <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      )}
    </div>
  );
};

export default StatCard;