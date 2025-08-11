# Frontend Configuration Guide

## Overview
This project uses centralized configuration management to avoid hardcoded endpoints scattered throughout the codebase.

## Configuration Files

### 1. `src/config/api.config.ts`
Central configuration file containing all API endpoints and service URLs.

```typescript
// Usage example
import { API_CONFIG, getBackendUrl } from '../config/api.config';

// Get backend URL
const url = getBackendUrl(API_CONFIG.BACKEND.ENDPOINTS.AUTH_PROFILE);
// Result: "http://localhost:8082/api/auth/profile"
```

### 2. Environment Variables
Copy `env.example` to `.env` and customize for your environment:

```bash
cp env.example .env
```

## Configuration Structure

### Backend API
- **Base URL**: Configurable via `REACT_APP_BACKEND_URL`
- **Default**: `http://localhost:8082`
- **Endpoints**: All API endpoints are defined in `API_CONFIG.BACKEND.ENDPOINTS`

### Keycloak
- **Base URL**: Configurable via `REACT_APP_KEYCLOAK_URL`
- **Default**: `http://localhost:8080`
- **Realm**: Configurable via `REACT_APP_KEYCLOAK_REALM`
- **Client ID**: Configurable via `REACT_APP_KEYCLOAK_CLIENT_ID`

## Best Practices

### ✅ Do:
```typescript
// Use centralized config
import { API_CONFIG, getBackendUrl } from '../config/api.config';
const url = getBackendUrl(API_CONFIG.BACKEND.ENDPOINTS.CONNECTION_TEST);
```

### ❌ Don't:
```typescript
// Avoid hardcoded URLs
const url = 'http://localhost:8082/api/test/connection';
```

## Environment-Specific Configuration

### Development
```env
REACT_APP_BACKEND_URL=http://localhost:8082
REACT_APP_KEYCLOAK_URL=http://localhost:8080
```

### Production
```env
REACT_APP_BACKEND_URL=https://api.yourapp.com
REACT_APP_KEYCLOAK_URL=https://auth.yourapp.com
```

### Staging
```env
REACT_APP_BACKEND_URL=https://api-staging.yourapp.com
REACT_APP_KEYCLOAK_URL=https://auth-staging.yourapp.com
```

## Helper Functions

### `getBackendUrl(endpoint: string)`
Combines backend base URL with endpoint path.

### `getKeycloakUrl(path: string)`
Combines Keycloak base URL with optional path.

### `getKeycloakRealmUrl(path: string)`
Combines Keycloak base URL with realm and optional path.

## Migration Guide

If you need to add new endpoints:

1. **Add to config**:
```typescript
// In api.config.ts
BACKEND: {
  ENDPOINTS: {
    NEW_ENDPOINT: '/api/new/endpoint'
  }
}
```

2. **Use in service**:
```typescript
// In your service
import { API_CONFIG } from '../config/api.config';
const response = await this.api.get(API_CONFIG.BACKEND.ENDPOINTS.NEW_ENDPOINT);
```

## Benefits

1. **Single source of truth** for all URLs
2. **Environment-specific** configuration
3. **Easy to change** URLs across entire app
4. **Type safety** with TypeScript
5. **Better maintainability**
6. **Easier testing** with different environments




