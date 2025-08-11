import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UpdateUserRequest, UserType } from '../features/user/types/user.types';
import { Button } from '../shared/components/ui/Button';
import { Input } from '../shared/components/ui/Input';
import { Card } from '../shared/components/ui/Card';
import './EditProfile.css';

const EditProfile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState<UpdateUserRequest>({
    firstName: '',
    lastName: '',
    bio: '',
    address: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        bio: user.bio || '',
        address: user.address || '',
      });
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      console.log('🔄 Submitting form data:', formData);
      await updateUser(formData);
      setMessage('Cập nhật thông tin thành công!');
      setTimeout(() => {
        navigate('/profile');
      }, 2000);
    } catch (error: any) {
      console.error('❌ Update profile error:', error);
      setMessage(error.message || 'Có lỗi xảy ra khi cập nhật thông tin');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }



  return (
    <div className="edit-profile-container">
      <Card>
        <div className="edit-profile-header">
          <h1>Chỉnh sửa thông tin cá nhân</h1>
          <p>Cập nhật thông tin của bạn</p>
        </div>

        <form onSubmit={handleSubmit} className="edit-profile-form">
          {/* Thông tin cơ bản */}
          <div className="form-section">
            <h3>Thông tin cơ bản</h3>
            
            <div className="form-group">
              <label htmlFor="firstName">Tên *</label>
              <Input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                placeholder="Nhập tên"
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Họ</label>
              <Input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                placeholder="Nhập họ"
              />
            </div>



            <div className="form-group">
              <label htmlFor="phoneNumber">Số điện thoại</label>
              <Input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Nhập số điện thoại"
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Địa chỉ</label>
              <Input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Nhập địa chỉ"
              />
            </div>
          </div>

          {/* Thông tin cho người dùng thật */}
          <div className="form-section">
            <h3>Thông tin cá nhân</h3>
            
            <div className="form-group">
              <label htmlFor="bio">Giới thiệu</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Viết gì đó về bản thân..."
                rows={3}
                className="form-textarea"
              />
            </div>



            <div className="form-row">
              <div className="form-group">
                <label htmlFor="dateOfBirth">Ngày sinh</label>
                <Input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                />
              </div>


            </div>


          </div>



          {message && (
            <div className={`message ${message.includes('thành công') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

          <div className="form-actions">
            <Button
              type="button"
              onClick={() => navigate('/profile')}
              variant="secondary"
              disabled={loading}
            >
              Hủy
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={loading}
            >
              {loading ? 'Đang cập nhật...' : 'Cập nhật thông tin'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default EditProfile;
