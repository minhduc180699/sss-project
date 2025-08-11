import React, { useState } from 'react';
import { UpdateUserRequest } from '../../features/user/types/user.types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card } from './ui/Card';
import './GraphQLTest.css';

const GraphQLTest: React.FC = () => {
  const [testResult, setTestResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<UpdateUserRequest>({
    firstName: 'Test',
    lastName: 'User Updated',
    bio: 'This is a test bio updated via GraphQL',
  });

  const testGetCurrentUser = async () => {
    setLoading(true);
    setTestResult('');
    
    try {
      console.log('🔍 Testing GraphQL getCurrentUser...');
      // TODO: Implement GraphQL service
      setTestResult('❌ GraphQL service not implemented yet');
    } catch (error: any) {
      console.error('❌ GetCurrentUser failed:', error);
      setTestResult(`❌ GetCurrentUser failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testUpdateCurrentUser = async () => {
    setLoading(true);
    setTestResult('');
    
    try {
      console.log('🔄 Testing GraphQL updateCurrentUser...');
      // TODO: Implement GraphQL service
      setTestResult('❌ GraphQL service not implemented yet');
    } catch (error: any) {
      console.error('❌ UpdateCurrentUser failed:', error);
      setTestResult(`❌ UpdateCurrentUser failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: UpdateUserRequest) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="graphql-test-container">
      <Card>
        <h2>GraphQL API Test</h2>
        
        <div className="test-buttons">
          <Button 
            onClick={testGetCurrentUser} 
            disabled={loading}
            variant="primary"
          >
            Test GetCurrentUser
          </Button>
          
          <Button 
            onClick={testUpdateCurrentUser} 
            disabled={loading}
            variant="primary"
          >
            Test UpdateCurrentUser
          </Button>
        </div>

        <div className="test-form">
          <h3>Test Update Data</h3>
          <div className="form-group">
            <label>First Name:</label>
            <Input
              type="text"
              name="firstName"
              value={formData.firstName || ''}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Last Name:</label>
            <Input
              type="text"
              name="lastName"
              value={formData.lastName || ''}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Bio:</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              rows={3}
              className="form-textarea"
            />
          </div>
          <div className="form-group">
            <label>Address:</label>
            <Input
              type="text"
              name="address"
              value={formData.address || ''}
              onChange={handleInputChange}
            />
          </div>
        </div>

        {loading && (
          <div className="loading">Testing GraphQL...</div>
        )}

        {testResult && (
          <div className="test-result">
            <h3>Test Result:</h3>
            <pre>{testResult}</pre>
          </div>
        )}
      </Card>
    </div>
  );
};

export default GraphQLTest;
