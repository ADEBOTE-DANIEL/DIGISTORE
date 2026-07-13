import api, { setTokens, clearTokens } from './api';
import { ENDPOINTS } from '../constants/config';

export interface User { id: number; email: string; first_name: string; last_name: string; avatar?: string; is_verified: boolean; }
export interface LoginPayload { email: string; password: string; }
export interface RegisterPayload { email: string; password: string; first_name: string; last_name: string; }
export interface AuthResponse { access: string; refresh: string; user: User; }

export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const res = await api.post<AuthResponse>(ENDPOINTS.LOGIN, payload);
  await setTokens(res.data.access, res.data.refresh);
  return res.data;
};
export const register = async (payload: RegisterPayload): Promise<AuthResponse> => {
  const res = await api.post<AuthResponse>(ENDPOINTS.REGISTER, payload);
  await setTokens(res.data.access, res.data.refresh);
  return res.data;
};
export const googleLogin = async (idToken: string): Promise<AuthResponse> => {
  const res = await api.post<AuthResponse>(ENDPOINTS.GOOGLE_AUTH, { id_token: idToken });
  await setTokens(res.data.access, res.data.refresh);
  return res.data;
};
export const getMe = async (): Promise<User> => (await api.get<User>(ENDPOINTS.ME)).data;
export const logout = async (): Promise<void> => {
  try { await api.post(ENDPOINTS.LOGOUT); } finally { await clearTokens(); }
};
