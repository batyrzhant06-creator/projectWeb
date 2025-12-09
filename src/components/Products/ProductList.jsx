import React from 'react';
import './ProductList.css';

const ProductList = ({ products, onEdit, onDelete }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return '#28a745';
      case 'sold':
        return '#dc3545';
      case 'pending':
        return '#ffc107';
      default:
        return '#6c757d';
    }
  };

  return (
    <div className="product-list-container">
      {products.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-car"></i>
          <h3>No Products Found</h3>
          <p>Add your first vehicle to get started</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Features</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-info">
                      <div className="product-image">
                        <img src={product.image} alt={product.name} />
                      </div>
                      <div className="product-details">
                        <div className="product-name">{product.name}</div>
                        <div className="product-id">ID: {product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="category-badge">{product.category}</span>
                  </td>
                  <td>
                    <div className="product-price">{formatPrice(product.price)}</div>
                  </td>
                  <td>
                    <span 
                      className="status-badge"
                      style={{ 
                        backgroundColor: `${getStatusColor(product.status)}20`,
                        color: getStatusColor(product.status)
                      }}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <div className="product-features">
                      {product.features.slice(0, 2).map((feature, index) => (
                        <div key={index} className="feature-item">
                          <i className="fas fa-check"></i> {feature}
                        </div>
                      ))}
                      {product.features.length > 2 && (
                        <div className="more-features">
                          +{product.features.length - 2} more
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-action btn-edit"
                        onClick={() => onEdit(product)}
                        title="Edit"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button 
                        className="btn-action btn-delete"
                        onClick={() => onDelete(product.id)}
                        title="Delete"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProductList;