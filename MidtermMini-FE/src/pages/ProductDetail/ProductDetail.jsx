import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productApi } from '../../api/productApi';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    productApi.getProductById(id)
      .then(data => setProduct(data))
      .catch(err => {
        if (err.response && err.response.status === 404) {
          setError('Product not found (404)');
        } else {
          setError(err.message);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      try {
        await productApi.deleteProduct(id);
        alert("Product deleted successfully!");
        navigate('/'); // Điều hướng về Home sau khi xóa
      } catch (err) {
        alert(err.response?.data?.message || "Failed to delete product");
      }
    }
  };

  if (loading) return <div className="loading">Loading details...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!product) return <div className="error">No product data</div>;

  return (
    <div className="product-detail-container">
      <Link to="/" className="back-link">&larr; Back to Products</Link>
      <div className="detail-card">
        <div className="detail-image">
          <img src={product.Image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'} alt={product.Name} />
        </div>
        <div className="detail-info">
          <h2>{product.Name}</h2>
          <span className="category-badge">{product.Category}</span>
          <div className="price-tag">${parseFloat(product.Price).toFixed(2)}</div>
          <p className="detail-stock"><strong>Stock Status:</strong> {product.Stock > 0 ? `${product.Stock} available in warehouse` : 'Out of stock'}</p>
          <div className="detail-description">
             <h3>Product Description</h3>
             <p>This is an amazing {product.Category} named {product.Name}. Designed with premium materials and high quality specifications, bringing the best experience for the user. Grab one while stock lasts!</p>
          </div>
          <div className="actions">
            <Link to={`/product/${id}/edit`} className="btn btn-warning">Edit Product</Link>
            <button className="btn btn-danger" onClick={handleDelete}>Delete Product</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
