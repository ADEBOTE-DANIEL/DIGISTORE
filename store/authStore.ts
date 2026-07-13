// Zustand global auth state — use in any component:
// const { user, isAuthenticated, login } = useAuthStore();
import { create } from 'zustand';
import { User, login as loginApi, register as registerApi, googleLogin as googleLoginApi, logout as logoutApi, getMe, LoginPayload, RegisterPayload } from '../services/authService';

interface AuthState {
  user: User | null; isAuthenticated: boolean; isLoading: boolean; error: string | null;
  login: (p: LoginPayload) => Promise<void>;
  register: (p: RegisterPayload) => Promise<void>;
  googleLogin: (token: string) => Promise<void>;
  logout: () => Promise<void>;
  fetchMe: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null, isAuthenticated: false, isLoading: false, error: null,
  login: async (payload) => {
    set({ isLoading: true, error: null });
    try { const d = await loginApi(payload); set({ user: d.user, isAuthenticated: true, isLoading: false }); }
    catch (e: any) { set({ error: e.response?.data?.detail || 'Login failed', isLoading: false }); throw e; }
  },
  register: async (payload) => {
    set({ isLoading: true, error: null });
    try { const d = await registerApi(payload); set({ user: d.user, isAuthenticated: true, isLoading: false }); }
    catch (e: any) { set({ error: e.response?.data?.detail || 'Registration failed', isLoading: false }); throw e; }
  },
  googleLogin: async (token) => {
    set({ isLoading: true, error: null });
    try { const d = await googleLoginApi(token); set({ user: d.user, isAuthenticated: true, isLoading: false }); }
    catch (e: any) { set({ error: 'Google login failed', isLoading: false }); throw e; }
  },
  logout: async () => {
    set({ isLoading: true });
    try { await logoutApi(); } finally { set({ user: null, isAuthenticated: false, isLoading: false }); }
  },
  fetchMe: async () => {
    try { const user = await getMe(); set({ user, isAuthenticated: true }); }
    catch { set({ user: null, isAuthenticated: false }); }
  },
  clearError: () => set({ error: null }),
}));
