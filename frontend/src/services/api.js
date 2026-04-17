import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // proxy handles forwarding
});

export const getProducts = (params = {}) => api.get('/products', { params }).then(r => r.data);
export const getProductById = (id) => api.get(`/products/${id}`).then(r => r.data);
