import React, { useState, useEffect, useCallback } from 'react';
import UserList from '../components/Users/UserList';
import UserForm from '../components/Users/UserForm';
import userService from '../services/userService';
import './Users.css';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  // Use useCallback to memoize the function
  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch (error) {
      showAlert('error', 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]); // Now loadUsers is a dependency but it's memoized

  const showAlert = useCallback((type, message) => {
    setAlert({ show: true, type, message });
    setTimeout(() => {
      setAlert({ show: false, type: '', message: '' });
    }, 3000);
  }, []);

  const handleCreate = useCallback(async (userData) => {
    try {
      await userService.create(userData);
      await loadUsers();
      setShowForm(false);
      showAlert('success', 'User created successfully');
    } catch (error) {
      showAlert('error', 'Failed to create user');
    }
  }, [loadUsers, showAlert]);

  const handleUpdate = useCallback(async (id, userData) => {
    try {
      await userService.update(id, userData);
      await loadUsers();
      setEditingUser(null);
      setShowForm(false);
      showAlert('success', 'User updated successfully');
    } catch (error) {
      showAlert('error', 'Failed to update user');
    }
  }, [loadUsers, showAlert]);

  const handleDelete = useCallback(async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userService.delete(id);
        await loadUsers();
        showAlert('success', 'User deleted successfully');
      } catch (error) {
        showAlert('error', 'Failed to delete user');
      }
    }
  }, [loadUsers, showAlert]);

  const handleEdit = useCallback((user) => {
    setEditingUser(user);
    setShowForm(true);
  }, []);

  const handleCancel = useCallback(() => {
    setShowForm(false);
    setEditingUser(null);
  }, []);

  return (
    <div className="users-page">
      {alert.show && (
        <div className={`alert alert-${alert.type}`}>
          <i className={`fas fa-${alert.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
          {alert.message}
        </div>
      )}

      <div className="page-header">
        <div className="header-content">
          <h1>Users Management</h1>
          <p>Manage your dealership employees</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingUser(null);
            setShowForm(true);
          }}
        >
          <i className="fas fa-plus"></i> Add New User
        </button>
      </div>

      {showForm && (
        <div className="form-modal-overlay">
          <div className="form-modal">
            <UserForm
              user={editingUser}
              onSubmit={editingUser ? 
                (data) => handleUpdate(editingUser.id, data) : 
                handleCreate}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}

      <div className="page-content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        ) : (
          <UserList
            users={users}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
};

export default Users;