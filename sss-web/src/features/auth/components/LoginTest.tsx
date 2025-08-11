import React, { useState } from 'react';
import { api } from '../../../shared/services/api';
import { Button } from '../../../shared/components/ui/Button';
import { Card } from '../../../shared/components/ui/Card';
import { API_CONFIG } from '../../../shared/utils/config';
import './LoginTest.css';

const LoginTest: React.FC = () => {
  const [testResult, setTestResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    setTestResult('');
    
    try {
      console.log('🔗 Testing connection to backend...');
      const response = await api.get(API_CONFIG.BACKEND.ENDPOINTS.CONNECTION_TEST);
      console.log('✅ Connection test response:', response);
      setTestResult(`✅ Connection successful: ${JSON.stringify(response, null, 2)}`);
    } catch (error: any) {
      console.error('❌ Connection test failed:', error);
      setTestResult(`❌ Connection failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testLogin = async () => {
    setLoading(true);
    setTestResult('');
    
    try {
      console.log('🔐 Testing login with admin/admin123...');
      const response = await api.post(API_CONFIG.BACKEND.ENDPOINTS.LOGIN_TEST, {
        username: 'admin',
        password: 'admin123'
      });
      console.log('✅ Login test response:', response);
      setTestResult(`✅ Login test successful: ${JSON.stringify(response, null, 2)}`);
    } catch (error: any) {
      console.error('❌ Login test failed:', error);
      setTestResult(`❌ Login test failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testRealLogin = async () => {
    setLoading(true);
    setTestResult('');
    
    try {
      console.log('🔐 Testing real login endpoint...');
      const response = await api.post<{data: any}>('/auth/login', {
        username: 'admin',
        password: 'admin123'
      });
      console.log('✅ Real login response:', response);
      setTestResult(`✅ Real login successful: ${JSON.stringify(response, null, 2)}`);
    } catch (error: any) {
      console.error('❌ Real login failed:', error);
      setTestResult(`❌ Real login failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="login-test-container">
      <h2>Backend Connection & Login Test</h2>
      
      <div className="test-buttons">
        <Button
          onClick={testConnection}
          disabled={loading}
          variant="secondary"
        >
          Test Connection
        </Button>
        
        <Button
          onClick={testLogin}
          disabled={loading}
          variant="secondary"
        >
          Test Login (Mock)
        </Button>
        
        <Button
          onClick={testRealLogin}
          disabled={loading}
          variant="secondary"
        >
          Test Real Login
        </Button>
      </div>

      {loading && (
        <div className="loading">Testing...</div>
      )}

      {testResult && (
        <div className="test-result">
          <h3>Test Result:</h3>
          <pre>{testResult}</pre>
        </div>
      )}
    </Card>
  );
};

export default LoginTest;
