import React from 'react';
import { User, UserType } from '../types/user.types';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { Card } from '../../../shared/components/ui/Card';
import { Avatar } from '../../../shared/components/ui/Avatar';
import { Search, RefreshCw, Plus, Edit, Trash2, Crown, User as UserIcon, Shield } from 'lucide-react';
import { format } from 'date-fns';
import './UserList.css';

interface UserListProps {
  users: User[];
  loading: boolean;
  currentPage: number;
  pageSize: number;
  totalUsers: number;
  searchTerm: string;
  onSearch: (term: string) => void;
  onPageChange: (page: number) => void;
  onCreateNew: () => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
  onRefresh: () => void;
}

const UserList: React.FC<UserListProps> = ({
  users,
  loading,
  currentPage,
  pageSize,
  totalUsers,
  searchTerm,
  onSearch,
  onPageChange,
  onCreateNew,
  onEditUser,
  onDeleteUser,
  onRefresh
}) => {
  // Safety check to ensure users is always an array
  const safeUsers = users || [];
  const totalPages = Math.ceil(totalUsers / pageSize);

  const getUserTypeIcon = (userType: UserType) => {
    switch (userType) {
      case UserType.ADMIN: return <Crown size={16} />;
      case UserType.MODERATOR: return <Shield size={16} />;
      case UserType.USER: return <UserIcon size={16} />;
      default: return <UserIcon size={16} />;
    }
  };

  const getUserTypeLabel = (userType: UserType) => {
    switch (userType) {
      case UserType.ADMIN: return 'Admin';
      case UserType.MODERATOR: return 'Moderator';
      case UserType.USER: return 'User';
      default: return 'Unknown';
    }
  };

  const getUserTypeColor = (userType: UserType) => {
    switch (userType) {
      case UserType.ADMIN: return 'text-red-600';
      case UserType.MODERATOR: return 'text-blue-600';
      case UserType.USER: return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'MMM dd, yyyy HH:mm');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  return (
    <div className="user-list">
      {/* Controls */}
      <div className="list-controls">
        <div className="search-section">
          <Input
            type="text"
            placeholder="Search users by username, name, or email..."
            value={searchTerm}
            onChange={handleSearchChange}
            leftIcon={<Search size={16} />}
            className="search-input"
          />
        </div>

        <div className="action-buttons">
          <Button
            onClick={onRefresh}
            variant="secondary"
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </Button>
          <Button
            onClick={onCreateNew}
            variant="primary"
          >
            <Plus size={16} />
            Add New User
          </Button>
        </div>
      </div>

      {/* Results Info */}
      <div className="results-info">
        <span>
          Showing {safeUsers.length} of {totalUsers} users
          {searchTerm && ` (filtered by "${searchTerm}")`}
        </span>
      </div>

      {/* Users Table */}
      <Card className="users-table-container">
        <div className="users-table">
          <div className="table-header">
            <div className="header-cell">User</div>
            <div className="header-cell">Type</div>
            <div className="header-cell">Status</div>
            <div className="header-cell">Created</div>
            <div className="header-cell">Actions</div>
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Loading users...</p>
            </div>
          ) : safeUsers.length === 0 ? (
            <div className="empty-state">
              <p>No users found</p>
              {searchTerm && <p>Try adjusting your search criteria</p>}
            </div>
          ) : (
            <div className="table-body">
              {safeUsers.map((user) => (
                <div key={user.id} className="table-row">
                  <div className="user-cell">
                    <Avatar
                      src={user.avatar}
                      alt={user.username}
                      fallback={user.firstName?.[0] || user.username[0]}
                    />
                    <div className="user-info">
                      <div className="user-name">
                        {user.firstName && user.lastName 
                          ? `${user.firstName} ${user.lastName}`
                          : user.username
                        }
                      </div>
                      <div className="user-email">{user.email}</div>
                    </div>
                  </div>
                  
                  <div className="type-cell">
                    <div className={`user-type ${getUserTypeColor(user.userType)}`}>
                      {getUserTypeIcon(user.userType)}
                      <span>{getUserTypeLabel(user.userType)}</span>
                    </div>
                  </div>
                  
                  <div className="status-cell">
                    <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  
                  <div className="date-cell">
                    {formatDate(user.createdAt)}
                  </div>
                  
                  <div className="actions-cell">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onEditUser(user)}
                      title="Edit user"
                    >
                      <Edit size={14} />
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onDeleteUser(user.id)}
                      title="Delete user"
                      className="delete-btn"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          
          <div className="page-numbers">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => onPageChange(page)}
                className="page-number"
              >
                {page}
              </Button>
            ))}
          </div>
          
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

export default UserList;
