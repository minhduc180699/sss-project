import Keycloak from 'keycloak-js';

// Keycloak configuration
const keycloakConfig = {
  url: process.env.REACT_APP_KEYCLOAK_URL || 'http://localhost:8080',
  realm: process.env.REACT_APP_KEYCLOAK_REALM || 'sss-realm',
  clientId: process.env.REACT_APP_KEYCLOAK_CLIENT_ID || 'sss-frontend'
};

class KeycloakService {
  private keycloak: Keycloak | null = null;
  private initialized = false;

  async initKeycloak(): Promise<boolean> {
    try {
      this.keycloak = new Keycloak(keycloakConfig);
      
      const authenticated = await this.keycloak.init({
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
        checkLoginIframe: false
      });

      this.initialized = true;
      console.log('✅ Keycloak initialized successfully');
      
      return authenticated;
    } catch (error) {
      console.error('❌ Failed to initialize Keycloak:', error);
      return false;
    }
  }

  async login(): Promise<void> {
    if (!this.keycloak) {
      throw new Error('Keycloak not initialized');
    }
    
    try {
      await this.keycloak.login({
        redirectUri: window.location.origin + '/auth/callback'
      });
    } catch (error) {
      console.error('❌ Login failed:', error);
      throw error;
    }
  }

  async loginWithCredentials(username: string, password: string): Promise<void> {
    try {
      // Call backend API for Keycloak authentication
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:8082'}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Invalid credentials');
      }

      const data = await response.json();
      
      // Store token
      if (data.accessToken) {
        localStorage.setItem('access_token', data.accessToken);
        localStorage.setItem('token', data.accessToken);
      }

      // Store user info
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      // Store token type for future reference
      if (data.tokenType) {
        localStorage.setItem('token_type', data.tokenType);
      }

      console.log('✅ Login successful with Keycloak token');
    } catch (error) {
      console.error('❌ Login with credentials failed:', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    if (!this.keycloak) {
      throw new Error('Keycloak not initialized');
    }
    
    try {
      await this.keycloak.logout({
        redirectUri: window.location.origin + '/login'
      });
    } catch (error) {
      console.error('❌ Logout failed:', error);
      throw error;
    }
  }

  getToken(): string | undefined {
    return this.keycloak?.token;
  }

  getTokenParsed(): any {
    return this.keycloak?.tokenParsed;
  }

  isAuthenticated(): boolean {
    return this.keycloak?.authenticated || false;
  }

  async updateToken(minValidity: number = 30): Promise<boolean> {
    if (!this.keycloak) {
      return false;
    }
    
    try {
      const refreshed = await this.keycloak.updateToken(minValidity);
      return refreshed;
    } catch (error) {
      console.error('❌ Token refresh failed:', error);
      return false;
    }
  }

  async updateKeycloakSession(): Promise<boolean> {
    if (!this.keycloak) {
      return false;
    }
    
    try {
      const refreshed = await this.keycloak.updateToken(30);
      console.log('✅ Keycloak session updated successfully');
      return refreshed;
    } catch (error) {
      console.log('⚠️ Keycloak session update failed:', error);
      return false;
    }
  }

  /**
   * Check if current token is valid
   */
  isTokenValid(): boolean {
    const token = localStorage.getItem('token') || localStorage.getItem('access_token');
    if (!token) {
      return false;
    }
    
    try {
      // For now, just check if token exists
      // In production, you should verify JWT token expiration
      return true;
    } catch (error) {
      console.log('❌ Token validation failed:', error);
      return false;
    }
  }

  /**
   * Get current authentication status
   */
  getAuthStatus(): { isAuthenticated: boolean; hasToken: boolean; hasUser: boolean } {
    const token = localStorage.getItem('token') || localStorage.getItem('access_token');
    const user = localStorage.getItem('user');
    
    return {
      isAuthenticated: this.isAuthenticated() || (!!token && !!user),
      hasToken: !!token,
      hasUser: !!user
    };
  }

  getUserInfo(): any {
    return this.keycloak?.tokenParsed;
  }

  hasRole(role: string): boolean {
    if (!this.keycloak?.tokenParsed?.realm_access?.roles) {
      return false;
    }
    return this.keycloak.tokenParsed.realm_access.roles.includes(role);
  }

  hasResourceRole(role: string, resource: string): boolean {
    if (!this.keycloak?.tokenParsed?.resource_access?.[resource]?.roles) {
      return false;
    }
    return this.keycloak.tokenParsed.resource_access[resource].roles.includes(role);
  }
}

export const keycloakService = new KeycloakService();
