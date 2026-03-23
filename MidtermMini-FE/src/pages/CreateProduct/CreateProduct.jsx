import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { productApi } from '../../api/productApi';
import './CreateProduct.css';

const CreateProduct = () => {
  const [formData, setFormData] = useState({
    Name: '',
    Category: '',
    Price: '',
    Image: '',
    Stock: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        ...formData,
        Price: parseFloat(formData.Price),
        Stock: parseInt(formData.Stock, 10)
      };

      await productApi.createProduct(payload);
      alert('Product created successfully!');
      navigate('/');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-container">
      <Link to="/" className="back-link">&larr; Back to Products</Link>
      <div className="form-card">
        <h2>Create New Product</h2>
        <p className="form-subtitle">Fill in the details below to add a new product to the catalog.</p>
        
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="Name">Product Name *</label>
            <input type="text" id="Name" name="Name" value={formData.Name} onChange={handleChange} placeholder="e.g. MacBook Air M2" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="Category">Category *</label>
            <select id="Category" name="Category" value={formData.Category} onChange={handleChange} required>
              <option value="" disabled>Select a category</option>
              <option value="Laptop">Laptop</option>
              <option value="Phone">Phone</option>
              <option value="Tablet">Tablet</option>
              <option value="Audio">Audio</option>
              <option value="Other">Other</option>
            </select>
          </div>
          
          <div className="form-row">
            <div className="form-group half">
              <label htmlFor="Price">Price ($) *</label>
              <input type="number" step="0.01" min="0.01" id="Price" name="Price" value={formData.Price} onChange={handleChange} placeholder="999.99" required />
            </div>
            
            <div className="form-group half">
              <label htmlFor="Stock">Stock *</label>
              <input type="number" min="0" id="Stock" name="Stock" value={formData.Stock} onChange={handleChange} placeholder="10" required />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="Image">Image URL</label>
            <input type="url" id="Image" name="Image" value={formData.Image} onChange={handleChange} placeholder="https://..." />
          </div>
          
          <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
            {loading ? 'Creating Product...' : 'Create Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
