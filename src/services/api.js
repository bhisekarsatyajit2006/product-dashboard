// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

export const fetchAllProducts = async () => {
  const response = await axios.get(`${API_BASE_URL}/products`);
  return response.data.products;
};

export const fetchProductById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/products/${id}`);
  return response.data;
};

// Optional: fetch with pagination (limit & skip)
export const fetchProductsWithPagination = async (limit = 10, skip = 0) => {
  const response = await axios.get(`${API_BASE_URL}/products?limit=${limit}&skip=${skip}`);
  return {
    products: response.data.products,
    total: response.data.total
  };
};