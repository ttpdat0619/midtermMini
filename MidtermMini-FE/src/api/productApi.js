import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

export const productApi = {
  // Lấy tất cả sản phẩm (Có hỗ trợ params category và search)
  getAllProducts: async (params = {}) => {
    const response = await axios.get(`${API_BASE_URL}/products`, { params });
    return response.data;
  },

  // Lấy chi tiết một sản phẩm theo ID
  getProductById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/products/${id}`);
    return response.data;
  },

  // Tạo sản phẩm mới
  createProduct: async (productData) => {
    const response = await axios.post(`${API_BASE_URL}/products`, productData);
    return response.data;
  },

  // Cập nhật sản phẩm
  updateProduct: async (id, productData) => {
    const response = await axios.put(`${API_BASE_URL}/products/${id}`, productData);
    return response.data;
  },

  // Xóa sản phẩm
  deleteProduct: async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/products/${id}`);
    return response.data;
  }
};
