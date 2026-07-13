// All AI calls go through Django — Gemini API key stays server-side only
import api from './api';
import { ENDPOINTS } from '../constants/config';
import { Product } from './productService';

export interface ChatMessage { role: 'user' | 'assistant'; content: string; }
export interface ChatResponse { message: string; suggestions?: Product[]; }
export interface RecommendResponse { products: Product[]; reason: string; }

export const sendChatMessage = async (messages: ChatMessage[], context?: string): Promise<ChatResponse> =>
  (await api.post<ChatResponse>(ENDPOINTS.AI_CHAT, { messages, context })).data;
export const getRecommendations = async (productIds?: number[]): Promise<RecommendResponse> =>
  (await api.post<RecommendResponse>(ENDPOINTS.AI_RECOMMEND, { viewed_products: productIds || [] })).data;
export const aiSearch = async (query: string): Promise<Product[]> =>
  (await api.post<Product[]>(ENDPOINTS.AI_SEARCH, { query })).data;
