import React from 'react';
import { Link } from 'react-router-dom';
import './RecentActivity.css';

const RecentActivity = ({ title, items, type, emptyMessage, viewAllLink }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getItemIcon = (item) => {
    if (type === 'products') {
      return 'fas fa-car';
    } else if (type === 'users') {
      return item.status === 'active' ? 'fas fa-user-check' : 'fas fa-user-clock';
    }
    return 'fas fa-circle';
  };

  const getItemColor = (item) => {
    if (type === 'products') {
      return '#007bff';
    } else if (type === 'users') {
      return item.status === 'active' ? '#28a745' : '#6c757d';
    }
    return '#6c757d';
  };

  return (
    <div className="recent-activity card">
      <div className="activity-header">
        <h3>{title}</h3>
        <Link to={viewAllLink} className="view-all-link">
          View All <i className="fas fa-arrow-right"></i>
        </Link>
      </div>

      <div className="activity-list">
        {items.length === 0 ? (
          <div className="empty-activity">
            <i className="fas fa-inbox"></i>
            <p>{emptyMessage}</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="activity-item">
              <div 
                className="activity-icon"
                style={{ backgroundColor: `${getItemColor(item)}20`, color: getItemColor(item) }}
              >
                <i className={getItemIcon(item)}></i>
              </div>
              
              <div className="activity-content">
                <div className="activity-title">
                  {type === 'products' ? item.name : item.name}
                </div>
                <div className="activity-subtitle">
                  {type === 'products' ? (
                    <>
                      <span className="activity-price">${item.price.toLocaleString()}</span>
                      <span className="activity-category">{item.category}</span>
                    </>
                  ) : (
                    <>
                      <span className="activity-role">{item.role}</span>
                      <span className={`activity-status status-${item.status}`}>
                        {item.status}
                      </span>
                    </>
                  )}
                </div>
              </div>
              
              <div className="activity-meta">
                {type === 'products' ? (
                  <div className="activity-date">
                    Added {formatDate(item.createdAt)}
                  </div>
                ) : (
                  <div className="activity-date">
                    Joined {formatDate(item.joinDate)}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentActivity;