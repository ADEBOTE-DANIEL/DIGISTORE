// Change API_BASE_URL to your local machine IP (ipconfig / ifconfig)
export const API_BASE_URL = 'https://matron-delicious-chili.ngrok-free.dev/api';
export const STRIPE_PUBLISHABLE_KEY = 'pk_test_51TsqH2FGK8rlWk2N21rnQTmm3tgnufQyM1fEnbjsuJc8yIO4aQ64kovbD8NwiYii94FrNdjf8hD6dAiDkbqlVJTl00TrA8OJV5';
export const GOOGLE_WEB_CLIENT_ID = '301132111523-1ep7u625f3s8alco51u37ie65fpvqu5c.apps.googleusercontent.com';

export const ENDPOINTS = {
  LOGIN: '/auth/login/', REGISTER: '/auth/register/', GOOGLE_AUTH: '/auth/google/',
  REFRESH_TOKEN: '/auth/token/refresh/', LOGOUT: '/auth/logout/', ME: '/auth/me/',
  PRODUCTS: '/products/', PRODUCT_DETAIL: (id: number) => `/products/${id}/`,
  CATEGORIES: '/products/categories/', SEARCH: '/products/search/', FEATURED: '/products/featured/',
  CART: '/cart/', CART_ADD: '/cart/add/', CART_REMOVE: (id: number) => `/cart/remove/${id}/`, CART_CLEAR: '/cart/clear/',
  MY_ORDERS: '/orders/my-orders/', ORDER_DETAIL: (id: number) => `/orders/${id}/`, DOWNLOAD: (id: number) => `/orders/${id}/download/`,
  CREATE_PAYMENT_INTENT: '/payments/create-intent/', CONFIRM_PAYMENT: '/payments/confirm/',
  AI_CHAT: '/ai/chat/', AI_RECOMMEND: '/ai/recommend/', AI_SEARCH: '/ai/search/',
};
