import { httpClient } from './http-client';
export const categoriesApi = Object.freeze({ list: () => httpClient.get('/categories') });
