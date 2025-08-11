import React, { useState } from 'react';
import { api } from '../services/api';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { API_CONFIG } from '../utils/config';
import './ConnectionTest.css';

const ConnectionTest: React.FC = () => {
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

  return (
    <Card className="connection-test-container">
      <h2>Backend Connection Test</h2>
      
      <div className="test-buttons">
        <Button
          onClick={testConnection}
          disabled={loading}
          variant="secondary"
        >
          Test Connection
        </Button>
      </div>

      {loading && (
        <div className="loading">Testing connection...</div>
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

export default ConnectionTest;
