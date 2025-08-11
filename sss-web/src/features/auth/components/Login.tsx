import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { Button, Input, Card } from '../../../shared/components/ui';
import { toast } from 'react-hot-toast';
import { keycloakService } from '../../../shared/services/keycloakService';
import './Login.css';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, loginWithCredentials } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      console.log('🚀 Starting login process...');
      // Use AuthContext to login with credentials
      await loginWithCredentials(username, password);
      console.log('✅ Login successful, showing success toast');
      toast.success('Đăng nhập thành công!');
      console.log('🔄 Navigating to dashboard...');
      navigate('/dashboard');
    } catch (error: any) {
      console.error('❌ Login error:', error);
      toast.error('Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeycloakLogin = async () => {
    setIsLoading(true);
    try {
      await login();
    } catch (error) {
      toast.error('Không thể kết nối đến hệ thống đăng nhập.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="floating-characters">
          <div className="character character-1">🎭</div>
          <div className="character character-2">⚔️</div>
          <div className="character character-3">🛡️</div>
          <div className="character character-4">🏰</div>
        </div>
      </div>
      
      <Card className="login-card">
        <div className="login-header">
          <h1 className="login-title">🎭 SSS</h1>
          <p className="login-subtitle">Social Story System</p>
          <p className="login-description">Khám phá thế giới nhân vật tuyệt vời</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="username">Tên đăng nhập</label>
            <Input
              id="username"
              type="text"
              placeholder="Nhập tên đăng nhập"
              value={username}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
              required
              className="login-input"
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Mật khẩu</label>
            <Input
              id="password"
              type="password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              required
              className="login-input"
            />
          </div>

          <Button 
            type="submit" 
            disabled={isLoading}
            className="login-submit-btn"
          >
            {isLoading ? 'Đang đăng nhập...' : '🚀 Đăng nhập'}
          </Button>
        </form>

        <div className="login-divider">
          <span>hoặc</span>
        </div>

        <Button 
          onClick={handleKeycloakLogin}
          disabled={isLoading}
          variant="secondary"
          className="keycloak-login-btn"
        >
          🔐 Đăng nhập với Keycloak
        </Button>

        <div className="login-footer">
          <p>Chưa có tài khoản? <a href="/register">Đăng ký ngay</a></p>
          <p><a href="/forgot-password">Quên mật khẩu?</a></p>
          <div className="auth-info">
            <p className="auth-note">
              🔐 Hệ thống hỗ trợ đăng nhập trực tiếp và đồng bộ với Keycloak
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Login;
