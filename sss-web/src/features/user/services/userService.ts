import { api } from '../../../shared/services/api';
import { User, CreateUserRequest, UpdateUserRequest, UserFilters, UserListResponse } from '../types/user.types';

export const userService = {
  // Get all users with filters
  async getUsers(filters?: UserFilters): Promise<UserListResponse> {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.userType) params.append('userType', filters.userType);
    if (filters?.isActive !== undefined) params.append('isActive', filters.isActive.toString());
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.size) params.append('size', filters.size.toString());

    const response = await api.get<any>(`/api/users?${params.toString()}`);
    
    // Map backend response to frontend format
    return {
      users: response.data || [],
      total: response.pagination?.totalElements || 0,
      page: response.pagination?.page || 0,
      size: response.pagination?.size || 10,
      totalPages: response.pagination?.totalPages || 0
    };
  },

  // Get user by ID
  async getUserById(id: string): Promise<User> {
    return await api.get<User>(`/api/users/${id}`);
  },

  // Create new user
  async createUser(userData: CreateUserRequest): Promise<User> {
    return await api.post<User>('/api/users', userData);
  },

  // Update user
  async updateUser(id: string, userData: UpdateUserRequest): Promise<User> {
    return await api.put<User>(`/api/users/${id}`, userData);
  },

  // Delete user
  async deleteUser(id: string): Promise<void> {
    await api.delete(`/api/users/${id}`);
  },

  // Activate/deactivate user
  async toggleUserStatus(id: string, isActive: boolean): Promise<User> {
    return await api.patch<User>(`/api/users/${id}/status`, { isActive });
  },

  // Change user role
  async changeUserRole(id: string, userType: string): Promise<User> {
    return await api.patch<User>(`/api/users/${id}/role`, { userType });
  },

  // Get current user profile
  async getCurrentUser(): Promise<User> {
    return await api.get<User>('/api/users/me');
  },

  // Update current user profile
  async updateCurrentUser(userData: UpdateUserRequest): Promise<User> {
    return await api.put<User>('/api/users/me', userData);
  }
};
