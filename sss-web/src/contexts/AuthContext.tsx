import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UpdateUserRequest, UserType } from '../features/user/types/user.types';
import { keycloakService } from '../shared/services/keycloakService';
import { api } from '../shared/services/api';
import { resetRelayStore } from '../shared/services/relayEnvironment';


interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: () => Promise<void>;
  loginWithCredentials: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: UpdateUserRequest) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    const init = async () => {
      if (!isMounted) return;
      await initializeAuth();
    };
    
    init();
    
    return () => {
      isMounted = false;
    };
  }, []);

  // Add effect to check authentication on mount
  useEffect(() => {
    // Check if we have valid authentication data on mount
    const checkAuthOnMount = () => {
      const authStatus = keycloakService.getAuthStatus();
      if (authStatus.isAuthenticated && !isAuthenticated) {
        console.log('🔄 Restoring authentication on mount...');
        const userFromStorage = localStorage.getItem('user');
        if (userFromStorage) {
          try {
            const user = JSON.parse(userFromStorage);
            setUser(user);
            setIsAuthenticated(true);
            console.log('✅ Authentication restored on mount');
          } catch (e) {
            console.log('⚠️ Failed to restore authentication on mount');
          }
        }
      }
    };
    
    checkAuthOnMount();
  }, [isAuthenticated]);

  const initializeAuth = async () => {
    try {
      setLoading(true);
      console.log('🔄 Initializing authentication...');
      
      // Check if user is already authenticated from localStorage
      const authStatus = keycloakService.getAuthStatus();
      console.log('🔍 Auth status:', authStatus);
      
      if (authStatus.isAuthenticated && authStatus.hasToken && authStatus.hasUser) {
        const userFromStorage = localStorage.getItem('user');
        try {
          const user = JSON.parse(userFromStorage!);
          console.log('✅ Found authenticated user in localStorage:', user);
          setUser(user);
          setIsAuthenticated(true);
          console.log('✅ Authentication restored from localStorage');
          return;
        } catch (e) {
          console.log('⚠️ Failed to parse user from localStorage, clearing...');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('token_type');
          localStorage.removeItem('access_token');
        }
      }
      
      // If no valid localStorage data, try Keycloak
      console.log('🔄 Trying Keycloak initialization...');
      const authenticated = await keycloakService.initKeycloak();
      
      if (authenticated) {
        console.log('✅ Keycloak authentication found');
        await loadUserProfile();
        setIsAuthenticated(true);
      } else {
        console.log('❌ No authentication found');
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error('❌ Error initializing auth:', error);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const loadUserProfile = async () => {
    try {
      console.log('🔄 Loading user profile...');
      
      // First try to get user from localStorage (from login response)
      const userFromStorage = localStorage.getItem('user');
      if (userFromStorage) {
        try {
          const user = JSON.parse(userFromStorage);
          console.log('✅ Found user in localStorage:', user);
          setUser(user);
          return;
        } catch (e) {
          console.log('⚠️ Failed to parse user from localStorage');
        }
      }
      
      // Fallback: try to get from Keycloak token
      const token = keycloakService.getToken();
      if (token) {
        localStorage.setItem('token', token);
        
        // Get user info from Keycloak token
        const userInfo = keycloakService.getUserInfo();
        if (userInfo) {
          const user: User = {
            id: userInfo.sub,
            username: userInfo.preferred_username || userInfo.email,
            firstName: userInfo.given_name || '',
            lastName: userInfo.family_name || '',
            email: userInfo.email || '',
            phoneNumber: userInfo.phone_number || '',
            address: userInfo.address?.formatted || '',
            userType: keycloakService.hasRole('ADMIN') ? UserType.ADMIN : UserType.USER,
            bio: '',
            avatar: '',
            dateOfBirth: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            isActive: true
          };
          setUser(user);
        }
      }
    } catch (error: any) {
      console.error('❌ Failed to load user profile:', error);
    }
  };

  const login = async () => {
    try {
      console.log('🔐 Redirecting to Keycloak login...');
      await keycloakService.login();
    } catch (error) {
      console.error('❌ Login error:', error);
      throw error;
    }
  };

  const loginWithCredentials = async (username: string, password: string) => {
    try {
      console.log('🔐 Logging in with credentials...');
      await keycloakService.loginWithCredentials(username, password);
      
      // Check token type to determine authentication method
      const tokenType = localStorage.getItem('token_type');
      console.log('🔑 Token type:', tokenType);
      
      if (tokenType === 'hybrid') {
        console.log('✅ Hybrid authentication successful - Keycloak sync enabled');
        // Try to initialize Keycloak session if available
        try {
          await keycloakService.updateKeycloakSession();
        } catch (error) {
          console.log('⚠️ Keycloak session update failed, but login continues');
        }
      } else {
        console.log('✅ Direct authentication successful - no Keycloak sync');
      }
      
      // After successful login, load user profile
      console.log('🔄 Loading user profile...');
      await loadUserProfile();
      
      console.log('✅ Setting isAuthenticated to true');
      setIsAuthenticated(true);
      
      console.log('✅ Login process completed successfully');
    } catch (error) {
      console.error('❌ Login with credentials error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      console.log('🔓 Logging out...');
      
      // Clear local state first
      setUser(null);
      setIsAuthenticated(false);
      
      // Clear all authentication data from localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('token_type');
      localStorage.removeItem('access_token');
      
      // Reset Relay store to clear cached data
      resetRelayStore();
      
      // Try to logout from Keycloak if available
      try {
        await keycloakService.logout();
      } catch (error) {
        console.log('⚠️ Keycloak logout failed, but local logout completed');
      }
      
      console.log('✅ Logout completed');
    } catch (error) {
      console.error('❌ Logout error:', error);
      // Even if logout fails, ensure local state is cleared
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('token_type');
      localStorage.removeItem('access_token');
      
      // Reset Relay store
      resetRelayStore();
      
      // Fallback: redirect manually to login
      window.location.href = '/login';
    }
  };

  const updateUser = async (userData: UpdateUserRequest) => {
    if (!user) return;
    
    try {
      console.log('🔄 Updating user:', userData);
      // TODO: Implement user update via API
      // const updatedUser = await api.updateUser(user.id, userData);
      // setUser(updatedUser);
      // localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('❌ Failed to update user:', error);
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated,
    login,
    loginWithCredentials,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
