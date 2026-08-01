import api from './api';
import { ENDPOINTS } from '../constants/config';

export interface OrderItem { id: number; product: { id: number; title: string; thumbnail: string; price: string }; quantity: number; price: string; }
export interface Order { id: number; items: OrderItem[]; total: string; status: 'pending'|'paid'|'failed'|'refunded'; created_at: string; payment_intent_id: string; }

export const getMyOrders = async (): Promise<Order[]> => {
  const res = await api.get(ENDPOINTS.MY_ORDERS);
  return Array.isArray(res.data) ? res.data : res.data.results ?? [];
};
export const getOrder = async (id: number): Promise<Order> => (await api.get<Order>(ENDPOINTS.ORDER_DETAIL(id))).data;
export const getDownloadUrl = async (orderId: number): Promise<{ url: string; expires: string }> =>
  (await api.get(ENDPOINTS.DOWNLOAD(orderId))).data;
