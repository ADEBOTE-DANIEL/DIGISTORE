// Stripe Payment Flow:
// 1. createPaymentIntent() → Django creates PaymentIntent → returns clientSecret
// 2. React Native uses clientSecret with confirmPayment() (Stripe SDK)
// 3. confirmPaymentBackend() → tells Django payment succeeded
// 4. Stripe webhook also notifies Django (most reliable method)
import api from './api';
import { ENDPOINTS } from '../constants/config';

export interface PaymentIntentResponse { client_secret: string; payment_intent_id: string; amount: number; currency: string; }
export const createPaymentIntent = async (items: { product_id: number; quantity: number }[]): Promise<PaymentIntentResponse> =>
  (await api.post<PaymentIntentResponse>(ENDPOINTS.CREATE_PAYMENT_INTENT, { items })).data;
export const confirmPaymentBackend = async (payload: { payment_intent_id: string; order_id: number }) =>
  (await api.post(ENDPOINTS.CONFIRM_PAYMENT, payload)).data;
