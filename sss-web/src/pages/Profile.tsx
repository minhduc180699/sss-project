import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../shared/components/ui/Button';
import { Card } from '../shared/components/ui/Card';
import { Avatar } from '../shared/components/ui/Avatar';
import './Profile.css';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleEditProfile = () => {
    navigate('/profile/edit');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-container">
      <Card>
        <div className="profile-header">
          <h2>Thông tin cá nhân</h2>
          <Button onClick={handleEditProfile} variant="primary">
            Chỉnh sửa
          </Button>
        </div>

        <div className="profile-content">
          <div className="profile-avatar">
            <Avatar 
              src={user.avatar} 
              alt={user.firstName || user.username}
              size="xl"
            />
          </div>

          <div className="profile-info">
            <div className="info-group">
              <label>Tên đăng nhập:</label>
              <span>{user.username}</span>
            </div>

            <div className="info-group">
              <label>Họ tên:</label>
              <span>{user.firstName} {user.lastName}</span>
            </div>

            <div className="info-group">
              <label>Email:</label>
              <span>{user.email}</span>
            </div>

            <div className="info-group">
              <label>Loại tài khoản:</label>
              <span>{user.userType}</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
