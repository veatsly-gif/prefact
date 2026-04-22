import { api } from '@/lib/api';
import type { LoginPayload, LoginResponse, User } from './types';

export const authApi = {
  login: (payload: LoginPayload) =>
    api<LoginResponse>('/api/auth/login', { method: 'POST', body: payload }),
  logout: () => api<void>('/api/auth/logout', { method: 'POST' }),
  me: () => api<User>('/api/auth/me'),
};
