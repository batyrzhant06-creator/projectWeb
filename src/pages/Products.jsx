import React, { useState, useEffect, useCallback } from 'react';
import ProductList from '../components/Products/ProductList';
import ProductForm from '../components/Products/ProductForm';
import productService from '../services/productService';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  // Use useCallback to memoize the function
  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await productService.getAll();
      setProducts(data);
    } catch (error) {
      showAlert('error', 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]); // Now loadProducts is a dependency but it's memoized

  const showAlert = useCallback((type, message) => {
    setAlert({ show: true, type, message });
    setTimeout(() => {
      setAlert({ show: false, type: '', message: '' });
    }, 3000);
  }, []);

  const handleCreate = useCallback(async (productData) => {
    try {
      await productService.create(productData);
      await loadProducts();
      setShowForm(false);
      showAlert('success', 'Product created successfully');
    } catch (error) {
      showAlert('error', 'Failed to create product');
    }
  }, [loadProducts, showAlert]);

  const handleUpdate = useCallback(async (id, productData) => {
    try {
      await productService.update(id, productData);
      await loadProducts();
      setEditingProduct(null);
      setShowForm(false);
      showAlert('success', 'Product updated successfully');
    } catch (error) {
      showAlert('error', 'Failed to update product');
    }
  }, [loadProducts, showAlert]);

  const handleDelete = useCallback(async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.delete(id);
        await loadProducts();
        showAlert('success', 'Product deleted successfully');
      } catch (error) {
        showAlert('error', 'Failed to delete product');
      }
    }
  }, [loadProducts, showAlert]);

  const handleEdit = useCallback((product) => {
    setEditingProduct(product);
    setShowForm(true);
  }, []);

  const handleCancel = useCallback(() => {
    setShowForm(false);
    setEditingProduct(null);
  }, []);

  return (
    <div className="products-page">
      {alert.show && (
        <div className={`alert alert-${alert.type}`}>
          <i className={`fas fa-${alert.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
          {alert.message}
        </div>
      )}

      <div className="page-header">
        <div className="header-content">
          <h1>Products Management</h1>
          <p>Manage your vehicle inventory</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingProduct(null);
            setShowForm(true);
          }}
        >
          <i className="fas fa-plus"></i> Add New Product
        </button>
      </div>

      {showForm && (
        <div className="form-modal-overlay">
          <div className="form-modal">
            <ProductForm
              product={editingProduct}
              onSubmit={editingProduct ? 
                (data) => handleUpdate(editingProduct.id, data) : 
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
            <p>Loading products...</p>
          </div>
        ) : (
          <ProductList
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
};

export default Products;