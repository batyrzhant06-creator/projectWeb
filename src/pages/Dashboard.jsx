import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import productService from '../services/productService';
import userService from '../services/userService';
import StatCard from '../components/Dashboard/StatCard';
import RecentActivity from '../components/Dashboard/RecentActivity';
import './Dashboard.css';

const Dashboard = () => {
  const [productStats, setProductStats] = useState(null);
  const [userStats, setUserStats] = useState(null);
  const [recentProducts, setRecentProducts] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Memoize the load function
  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [productStatsData, userStatsData, products, users] = await Promise.all([
        productService.getStats(),
        userService.getStats(),
        productService.getAll(),
        userService.getAll()
      ]);

      setProductStats(productStatsData);
      setUserStats(userStatsData);
      setRecentProducts(products.slice(0, 5));
      setRecentUsers(users.slice(0, 5));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <p>Welcome back! Here's what's happening with your dealership.</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <StatCard
          title="Total Products"
          value={productStats?.total || 0}
          icon="fas fa-car"
          color="var(--accent)"
          trend="+12%"
          link="/admin/products"
        />
        <StatCard
          title="Available Vehicles"
          value={productStats?.available || 0}
          icon="fas fa-check-circle"
          color="#28a745"
          trend="+8%"
          link="/admin/products"
        />
        <StatCard
          title="Total Users"
          value={userStats?.total || 0}
          icon="fas fa-users"
          color="#007bff"
          trend="+5%"
          link="/admin/users"
        />
        <StatCard
          title="Active Employees"
          value={userStats?.active || 0}
          icon="fas fa-user-check"
          color="#17a2b8"
          trend="+3%"
          link="/admin/users"
        />
        <StatCard
          title="Categories"
          value={productStats?.categories || 0}
          icon="fas fa-tags"
          color="#6f42c1"
          trend="+2"
          link="/admin/products"
        />
        <StatCard
          title="Total Value"
          value={`$${(productStats?.totalValue || 0).toLocaleString()}`}
          icon="fas fa-dollar-sign"
          color="#ffc107"
          trend="+15%"
          link="/admin/products"
        />
      </div>

      {/* Recent Activity */}
      <div className="recent-activity-grid">
        <RecentActivity
          title="Recent Products"
          items={recentProducts}
          type="products"
          emptyMessage="No products added yet"
          viewAllLink="/admin/products"
        />
        <RecentActivity
          title="Recent Users"
          items={recentUsers}
          type="users"
          emptyMessage="No users added yet"
          viewAllLink="/admin/users"
        />
      </div>

      {/* Quick Actions */}
      <div className="quick-actions card">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <Link to="/admin/products" className="action-card">
            <div className="action-icon">
              <i className="fas fa-plus-circle"></i>
            </div>
            <div className="action-content">
              <h4>Add New Product</h4>
              <p>Add a new vehicle to inventory</p>
            </div>
          </Link>
          <Link to="/admin/users" className="action-card">
            <div className="action-icon">
              <i className="fas fa-user-plus"></i>
            </div>
            <div className="action-content">
              <h4>Add New User</h4>
              <p>Add a new employee/user</p>
            </div>
          </Link>
          <div className="action-card">
            <div className="action-icon">
              <i className="fas fa-chart-bar"></i>
            </div>
            <div className="action-content">
              <h4>View Reports</h4>
              <p>View sales and performance reports</p>
            </div>
          </div>
          <div className="action-card">
            <div className="action-icon">
              <i className="fas fa-cog"></i>
            </div>
            <div className="action-content">
              <h4>Settings</h4>
              <p>Manage system settings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;