import { httpClient } from './http-client';
export const productsApi = Object.freeze({ list: (params = {}) => httpClient.get('/products', params), getById: (id) => httpClient.get(`/products/${encodeURIComponent(id)}`), bestSellers: (limit = 6) => httpClient.get('/products/best-sellers', { limit }) });
