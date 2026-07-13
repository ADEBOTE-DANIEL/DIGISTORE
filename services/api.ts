// ============================================================
// API.TS — The Bridge between React Native and Django
// Every request goes through here. Automatically attaches JWT
// tokens and refreshes them when they expire (401 handling).
// ============================================================
import axios, { AxiosInstance } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL, ENDPOINTS } from '../constants/config';

export const TOKEN_KEYS = { ACCESS: 'digistore_access_token', REFRESH: 'digistore_refresh_token' };
export const getAccessToken = () => SecureStore.getItemAsync(TOKEN_KEYS.ACCESS);
export const getRefreshToken = () => SecureStore.getItemAsync(TOKEN_KEYS.REFRESH);
export const setTokens = async (access: string, refresh: string) => {
  await SecureStore.setItemAsync(TOKEN_KEYS.ACCESS, access);
  await SecureStore.setItemAsync(TOKEN_KEYS.REFRESH, refresh);
};
export const clearTokens = async () => {
  await SecureStore.deleteItemAsync(TOKEN_KEYS.ACCESS);
  await SecureStore.deleteItemAsync(TOKEN_KEYS.REFRESH);
};

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL, timeout: 15000,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

// Attach JWT token to every request automatically
api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

let isRefreshing = false;
let failedQueue: Array<{ resolve: (t: string) => void; reject: (e: unknown) => void }> = [];
const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((p) => error ? p.reject(error) : p.resolve(token!));
  failedQueue = [];
};

// Auto-refresh token on 401, then retry original request
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const orig = error.config;
    if (error.response?.status === 401 && !orig._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => { failedQueue.push({ resolve, reject }); })
          .then((token) => { orig.headers.Authorization = `Bearer ${token}`; return api(orig); });
      }
      orig._retry = true; isRefreshing = true;
      try {
        const refresh = await getRefreshToken();
        if (!refresh) throw new Error('No refresh token');
        const res = await axios.post(`${API_BASE_URL}${ENDPOINTS.REFRESH_TOKEN}`, { refresh });
        const { access } = res.data;
        await SecureStore.setItemAsync(TOKEN_KEYS.ACCESS, access);
        processQueue(null, access);
        orig.headers.Authorization = `Bearer ${access}`;
        return api(orig);
      } catch (e) {
        processQueue(e, null);
        await clearTokens();
        return Promise.reject(e);
      } finally { isRefreshing = false; }
    }
    return Promise.reject(error);
  }
);

export default api;
