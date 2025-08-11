import React, { useState, useEffect } from 'react';
import { User, CreateUserRequest, UpdateUserRequest } from '../features/user/types/user.types';
import { userService } from '../features/user/services/userService';
import { UserForm, UserList } from '../features/user';
import { Button } from '../shared/components/ui/Button';
import { Card } from '../shared/components/ui/Card';
import './AdminUserManagement.css';

// Admin User Management Component
const AdminUserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  // Pagination & Search
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);
  const [totalUsers, setTotalUsers] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');

  // Load users on component mount and when page/search changes
  useEffect(() => {
    loadUsers();
  }, [currentPage, searchTerm]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await userService.getUsers({
        page: currentPage,
        size: pageSize,
        search: searchTerm
      });
      
      setUsers(response.users);
      setTotalUsers(response.total);
    } catch (err: any) {
      setError(err.message || 'Failed to load users');
      console.error('Error loading users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (userData: CreateUserRequest) => {
    try {
      setLoading(true);
      setError(null);
      
      await userService.createUser(userData);
      
      setSuccess('User created successfully!');
      setShowForm(false);
      loadUsers(); // Refresh the list
    } catch (err: any) {
      setError(err.message || 'Failed to create user');
      console.error('Error creating user:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async (userData: UpdateUserRequest) => {
    if (!editingUser) return;
    
    try {
      setLoading(true);
      setError(null);
      
      await userService.updateUser(editingUser.id, userData);
      
      setSuccess('User updated successfully!');
      setShowForm(false);
      setEditingUser(null);
      loadUsers(); // Refresh the list
    } catch (err: any) {
      setError(err.message || 'Failed to update user');
      console.error('Error updating user:', err);
    } finally {
      setLoading(false);
    }
  };

  // Unified handler for form submission
  const handleFormSubmit = async (userData: CreateUserRequest | UpdateUserRequest) => {
    if (formMode === 'create') {
      await handleCreateUser(userData as CreateUserRequest);
    } else {
      await handleUpdateUser(userData as UpdateUserRequest);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      
      await userService.deleteUser(userId);
      
      setSuccess('User deleted successfully!');
      loadUsers(); // Refresh the list
    } catch (err: any) {
      setError(err.message || 'Failed to delete user');
      console.error('Error deleting user:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setFormMode('edit');
    setShowForm(true);
  };

  const handleCreateNew = () => {
    setEditingUser(null);
    setFormMode('create');
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingUser(null);
    setError(null);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(0); // Reset to first page when searching
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  return (
    <div className="admin-user-management">
      <div className="admin-header">
        <h1>👥 User Management</h1>
        <p>Manage users in both MongoDB and Keycloak</p>
      </div>

      {/* Messages */}
      {error && (
        <div className="alert alert-error">
          <span>❌ {error}</span>
          <Button onClick={clearMessages} variant="ghost" className="close-btn">×</Button>
        </div>
      )}
      
      {success && (
        <div className="alert alert-success">
          <span>✅ {success}</span>
          <Button onClick={clearMessages} variant="ghost" className="close-btn">×</Button>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <UserForm
              mode={formMode}
              initialData={editingUser}
              onSubmit={handleFormSubmit}
              onCancel={handleCancelForm}
              loading={loading}
            />
          </div>
        </div>
      )}

      {/* User List */}
      <UserList
        users={users}
        loading={loading}
        currentPage={currentPage}
        pageSize={pageSize}
        totalUsers={totalUsers}
        searchTerm={searchTerm}
        onSearch={handleSearch}
        onPageChange={handlePageChange}
        onCreateNew={handleCreateNew}
        onEditUser={handleEditUser}
        onDeleteUser={handleDeleteUser}
        onRefresh={loadUsers}
      />
    </div>
  );
};

export default AdminUserManagement;
