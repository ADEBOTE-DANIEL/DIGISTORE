import api from './api';
import { ENDPOINTS } from '../constants/config';

const fixMediaUrl = (url: string) => {
  if (!url) return url;
  url = url.replace('http://127.0.0.1:8000', 'https://digistore-backend-iypt.onrender.com');
  url = url.replace('https://matron-delicious-chili.ngrok-free.dev', 'https://digistore-backend-iypt.onrender.com');
  return url;
};
export interface Category { id: number; name: string; icon: string; slug: string; }
export interface Product {
  id: number; title: string; description: string; price: string; category: Category;
  thumbnail: string; file_size: string; file_type: string; preview_url?: string;
  rating: number; review_count: number; is_featured: boolean; tags: string[]; created_at: string;
}
export interface PaginatedResponse<T> { count: number; next: string | null; previous: string | null; results: T[]; }

export const getProducts = async (params?: object): Promise<PaginatedResponse<Product>> => {
  const res = (await api.get<PaginatedResponse<Product>>(ENDPOINTS.PRODUCTS, { params })).data;
  res.results = res.results.map(p => ({ ...p, thumbnail: fixMediaUrl(p.thumbnail) }));
  return res;
};

export const getProduct = async (id: number): Promise<Product> => {
  const res = (await api.get<Product>(ENDPOINTS.PRODUCT_DETAIL(id))).data;
  return { ...res, thumbnail: fixMediaUrl(res.thumbnail) };
};

export const getFeatured = async (): Promise<Product[]> => {
  const res = (await api.get<any>(ENDPOINTS.FEATURED)).data;
  const list = Array.isArray(res) ? res : res.results ?? [];
  return list.map((p: Product) => ({ ...p, thumbnail: fixMediaUrl(p.thumbnail) }));
};

export const getCategories = async (): Promise<Category[]> =>
  (await api.get<Category[]>(ENDPOINTS.CATEGORIES)).data;

export const searchProducts = async (query: string): Promise<Product[]> =>
  (await api.get<Product[]>(ENDPOINTS.SEARCH, { params: { q: query } })).data;