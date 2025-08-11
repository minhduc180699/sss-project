import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { Avatar } from './ui/Avatar';
import { Button } from './ui/Button';
import { 
  Home, 
  User, 
  Settings, 
  LogOut, 
  Users,
  Plus 
} from 'lucide-react';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const isAdmin = user?.userType === 'ADMIN';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/dashboard" className="navbar-logo">
            SSS Platform
          </Link>
        </div>

        <div className="navbar-menu">
          <Link to="/dashboard" className="navbar-item">
            <Home size={20} />
            <span>Trang chủ</span>
          </Link>
          <Link to="/feed" className="navbar-item">
            <Plus size={20} />
            <span>Bài viết</span>
          </Link>
          {isAdmin && (
            <Link to="/admin/users" className="navbar-item">
              <Users size={20} />
              <span>Quản lý người dùng</span>
            </Link>
          )}
        </div>

        <div className="navbar-user">
          <div className="user-menu">
            <Avatar 
              src={user?.avatar} 
              alt={user?.firstName || user?.username || 'User'} 
              size="sm"
            />
            <span className="user-name">{user?.firstName || user?.username}</span>
          </div>
          
          <div className="user-actions">
            <Link to="/profile" className="navbar-item">
              <User size={20} />
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut size={20} />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
