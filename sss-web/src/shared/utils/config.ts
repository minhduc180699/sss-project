// API Configuration - Centralized endpoint management
export const API_CONFIG = {
  // Backend API
  BACKEND: {
    BASE_URL: process.env.REACT_APP_BACKEND_URL || 'http://localhost:8082',
    ENDPOINTS: {
      // Test endpoints
      CONNECTION_TEST: '/api/test/connection',
      LOGIN_TEST: '/api/test/login-test',
      
      // Auth endpoints  
      AUTH_LOGIN: '/api/auth/login',
      AUTH_LOGOUT: '/api/auth/logout',
      AUTH_PROFILE: '/api/auth/profile',
      AUTH_KEYCLOAK_CONFIG: '/api/auth/public/keycloak-config',
      AUTH_JWT_TEST: '/api/auth/public/test-jwt',
      
      // User endpoints
      USERS_ME: '/api/users/me',
      USERS_BY_ID: (id: string) => `/api/users/${id}`,
      UPDATE_USER: (id: string) => `/api/users/${id}`,
      
      // GraphQL
      GRAPHQL: '/graphql',
      GRAPHIQL: '/graphiql',
      
      // Admin endpoints
      ADMIN_USERS: '/api/admin/users',
      ADMIN_SYNC_STATUS: '/api/admin/sync/status',
      ADMIN_SYNC_TEST: '/api/admin/sync/test-keycloak',
      ADMIN_SYNC_BULK: '/api/admin/sync/mongodb-to-keycloak'
    }
  },
  
  // Keycloak Configuration
  KEYCLOAK: {
    BASE_URL: process.env.REACT_APP_KEYCLOAK_URL || 'http://localhost:8080',
    REALM: process.env.REACT_APP_KEYCLOAK_REALM || 'sss-realm',
    CLIENT_ID: process.env.REACT_APP_KEYCLOAK_CLIENT_ID || 'sss-frontend',
    ADMIN_CONSOLE: '/admin'
  }
};

// Helper functions
export const getBackendUrl = (endpoint: string): string => {
  return `${API_CONFIG.BACKEND.BASE_URL}${endpoint}`;
};

export const getKeycloakUrl = (path: string = ''): string => {
  return `${API_CONFIG.KEYCLOAK.BASE_URL}${path}`;
};

export const getKeycloakRealmUrl = (path: string = ''): string => {
  return `${API_CONFIG.KEYCLOAK.BASE_URL}/realms/${API_CONFIG.KEYCLOAK.REALM}${path}`;
};

// Environment-specific configurations
export const getEnvironment = () => {
  return process.env.NODE_ENV || 'development';
};

export const isProduction = () => {
  return getEnvironment() === 'production';
};

export const isDevelopment = () => {
  return getEnvironment() === 'development';
};
