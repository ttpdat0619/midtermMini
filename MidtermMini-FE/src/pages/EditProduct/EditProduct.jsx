import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { productApi } from '../../api/productApi';
import '../CreateProduct/CreateProduct.css'; // Dùng chung CSS với CreateProduct

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    Name: '',
    Category: '',
    Price: '',
    Image: '',
    Stock: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Fetch dữ liệu sản phẩm cũ
  useEffect(() => {
    productApi.getProductById(id)
      .then(data => {
        setFormData({
          Name: data.Name || '',
          Category: data.Category || '',
          Price: data.Price || '',
          Image: data.Image || '',
          Stock: data.Stock !== undefined ? data.Stock : ''
        });
        setLoading(false);
      })
      .catch(err => {
        setError(err.response?.data?.message || 'Failed to load product details');
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const payload = {
        ...formData,
        Price: parseFloat(formData.Price),
        Stock: parseInt(formData.Stock, 10)
      };

      await productApi.updateProduct(id, payload);
      alert('Product updated successfully!');
      navigate(`/product/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="create-container"><div className="loading">Loading product data...</div></div>;

  return (
    <div className="create-container">
      <Link to={`/product/${id}`} className="back-link">&larr; Back to Detail</Link>
      <div className="form-card">
        <h2>Edit Product</h2>
        <p className="form-subtitle">Update the variations below for this product.</p>
        
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="Name">Product Name *</label>
            <input type="text" id="Name" name="Name" value={formData.Name} onChange={handleChange} required />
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
              <input type="number" step="0.01" min="0.01" id="Price" name="Price" value={formData.Price} onChange={handleChange} required />
            </div>
            <div className="form-group half">
              <label htmlFor="Stock">Stock *</label>
              <input type="number" min="0" id="Stock" name="Stock" value={formData.Stock} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="Image">Image URL</label>
            <input type="url" id="Image" name="Image" value={formData.Image} onChange={handleChange} />
          </div>
          <button type="submit" className="btn btn-warning submit-btn" disabled={saving}>
            {saving ? 'Saving Changes...' : 'Save Product Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
