import api from './api';
import type { StoreProduct } from '../types/store';

interface ProductsListResponse {
  products: StoreProduct[];
  pagination?: {
    total: number;
    page: number;
    totalPages: number;
  };
}

interface ProductDetailResponse {
  product: StoreProduct;
}

export const productService = {
  getProducts: (params?: Record<string, string | number>) =>
    api.get<ProductsListResponse>('/products', { params }),
  getProductById: (id: string) => api.get<ProductDetailResponse>(`/products/${id}`),
  createProduct: (data: FormData | Record<string, unknown>) =>
    api.post<ProductDetailResponse>('/products', data),
  updateProduct: (id: string, data: FormData | Record<string, unknown>) =>
    api.put<ProductDetailResponse>(`/products/${id}`, data),
  deleteProduct: (id: string) => api.delete<{ success?: boolean }>(`/products/${id}`),
};
