import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../../api/productApi';
import './ProductsList.css';

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const fetchProducts = () => {
    setLoading(true);
    
    // Thu thập query params
    const params = {};
    if (search.trim()) params.search = search;
    if (category) params.category = category;

    productApi.getAllProducts(params)
      .then(data => setProducts(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  // Cập nhật danh sách khi load lần đầu hoặc khi category thay đổi
  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  // Submit form tìm kiếm khi ấn Enter hoặc bấm Search
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  if (loading && products.length === 0) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="container">
      <h2>Products List</h2>
      
      <div className="controls-bar">
        <Link to="/create" className="btn btn-primary add-btn">Add New Product</Link>
        
        <form className="filter-form" onSubmit={handleSearchSubmit}>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            className="filter-select"
          >
            <option value="">All Categories</option>
            <option value="Laptop">Laptop</option>
            <option value="Phone">Phone</option>
            <option value="Tablet">Tablet</option>
            <option value="Audio">Audio</option>
          </select>

          <div className="search-box">
            <input 
              type="text" 
              placeholder="Search by name..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="btn btn-secondary search-btn">Search</button>
          </div>
        </form>
      </div>

      <div className="products-grid">
        {products.map(p => (
          <div key={p.ProductId} className="product-card">
            <img src={p.Image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300'} alt={p.Name} />
            <div className="product-info">
              <h3>{p.Name}</h3>
              <p>Category: <strong>{p.Category}</strong></p>
              <p className="price">${parseFloat(p.Price).toFixed(2)}</p>
              <p className={p.Stock > 0 ? 'stock in-stock' : 'stock out-stock'}>
                Stock: {p.Stock}
              </p>
              <Link to={`/product/${p.ProductId}`} className="btn btn-secondary view-btn">View Details</Link>
            </div>
          </div>
        ))}
        {products.length === 0 && !loading && <div className="empty-state"><p>No products found matching your criteria.</p></div>}
      </div>
    </div>
  );
};

export default ProductsList;
