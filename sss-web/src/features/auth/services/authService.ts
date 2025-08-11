import { api } from '../../../shared/services/api';
import { LoginCredentials, AuthUser } from '../types/auth.types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthUser> {
    return await api.post<AuthUser>('/api/auth/login', credentials);
  },

  async logout(): Promise<void> {
    await api.post('/api/auth/logout');
  },

  async getCurrentUser(): Promise<AuthUser> {
    return await api.get<AuthUser>('/api/users/me');
  },

  async refreshToken(): Promise<{ accessToken: string }> {
    return await api.post<{ accessToken: string }>('/api/auth/refresh');
  }
};
