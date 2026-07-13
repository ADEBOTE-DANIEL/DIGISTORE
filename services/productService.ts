import api from './api';
import { ENDPOINTS } from '../constants/config';

export interface Category { id: number; name: string; icon: string; slug: string; }
export interface Product {
  id: number; title: string; description: string; price: string; category: Category;
  thumbnail: string; file_size: string; file_type: string; preview_url?: string;
  rating: number; review_count: number; is_featured: boolean; tags: string[]; created_at: string;
}
export interface PaginatedResponse<T> { count: number; next: string | null; previous: string | null; results: T[]; }

export const getProducts = async (params?: object): Promise<PaginatedResponse<Product>> =>
  (await api.get<PaginatedResponse<Product>>(ENDPOINTS.PRODUCTS, { params })).data;
export const getProduct = async (id: number): Promise<Product> =>
  (await api.get<Product>(ENDPOINTS.PRODUCT_DETAIL(id))).data;
export const getFeatured = async (): Promise<Product[]> =>
  (await api.get<Product[]>(ENDPOINTS.FEATURED)).data;
export const getCategories = async (): Promise<Category[]> =>
  (await api.get<Category[]>(ENDPOINTS.CATEGORIES)).data;
export const searchProducts = async (query: string): Promise<Product[]> =>
  (await api.get<Product[]>(ENDPOINTS.SEARCH, { params: { q: query } })).data;
