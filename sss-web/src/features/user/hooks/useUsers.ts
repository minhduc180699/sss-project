import { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import { User, UserFilters, UserListResponse } from '../types/user.types';

export const useUsers = (filters?: UserFilters) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    size: 10,
    totalPages: 0
  });

  const fetchUsers = async (userFilters?: UserFilters) => {
    try {
      setLoading(true);
      setError(null);
      const response: UserListResponse = await userService.getUsers(userFilters || filters);
      
      // Safety check to ensure users is always an array
      setUsers(response.users || []);
      setPagination({
        total: response.total || 0,
        page: response.page || 1,
        size: response.size || 10,
        totalPages: response.totalPages || 0
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch users');
      // Set empty array on error to prevent undefined issues
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [filters]);

  const refreshUsers = () => {
    fetchUsers();
  };

  const updateUser = async (id: string, userData: any) => {
    try {
      const updatedUser = await userService.updateUser(id, userData);
      setUsers(prev => prev.map(user => user.id === id ? updatedUser : user));
      return updatedUser;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update user');
      throw err;
    }
  };

  const deleteUser = async (id: string) => {
    try {
      await userService.deleteUser(id);
      setUsers(prev => prev.filter(user => user.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete user');
      throw err;
    }
  };

  const toggleUserStatus = async (id: string, isActive: boolean) => {
    try {
      const updatedUser = await userService.toggleUserStatus(id, isActive);
      setUsers(prev => prev.map(user => user.id === id ? updatedUser : user));
      return updatedUser;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle user status');
      throw err;
    }
  };

  const changeUserRole = async (id: string, userType: string) => {
    try {
      const updatedUser = await userService.changeUserRole(id, userType);
      setUsers(prev => prev.map(user => user.id === id ? updatedUser : user));
      return updatedUser;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to change user role');
      throw err;
    }
  };

  return {
    users,
    loading,
    error,
    pagination,
    refreshUsers,
    updateUser,
    deleteUser,
    toggleUserStatus,
    changeUserRole,
    fetchUsers
  };
};
