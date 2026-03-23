import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import ProductsList from './pages/ProductsList/ProductsList';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import CreateProduct from './pages/CreateProduct/CreateProduct';
import EditProduct from './pages/EditProduct/EditProduct';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        
        <main className="app-main">
          <Routes>
            <Route path="/" element={<ProductsList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/product/:id/edit" element={<EditProduct />} />
            <Route path="/create" element={<CreateProduct />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>&copy; 2026 MidTerm Mini Project - Built with React & Vite.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
