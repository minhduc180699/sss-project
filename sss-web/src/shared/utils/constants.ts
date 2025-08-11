// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  POSTS: {
    BASE: '/posts',
    LIKE: (id: string) => `/posts/${id}/like`,
    VOTE: (postId: string, optionId: string) => `/posts/${postId}/poll/${optionId}/vote`,
  },
  USERS: {
    BASE: '/users',
    ADMIN: '/admin/users',
  },
} as const;

// User Roles
export const USER_ROLES = {
  ADMIN: 'ADMIN',
  USER: 'USER',
  MODERATOR: 'MODERATOR',
} as const;

// Post Types
export const POST_TYPES = {
  TEXT: 'TEXT',
  IMAGE: 'IMAGE',
  POLL: 'POLL',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER_DATA: 'userData',
  THEME: 'theme',
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const;

// Validation
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  MAX_POST_CONTENT_LENGTH: 1000,
  MAX_POLL_OPTIONS: 10,
} as const;
