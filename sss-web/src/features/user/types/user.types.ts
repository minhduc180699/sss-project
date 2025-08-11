export interface User {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  bio?: string;
  dateOfBirth?: string;
  phoneNumber?: string;
  address?: string;
  userType: UserType;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export enum UserType {
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
  USER = 'USER'
}

export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  userType?: UserType;
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  bio?: string;
  dateOfBirth?: string;
  phoneNumber?: string;
  address?: string;
  avatar?: string;
}

export interface UserFilters {
  search?: string;
  userType?: UserType;
  isActive?: boolean;
  page?: number;
  size?: number;
}

export interface UserListResponse {
  users: User[];
  total: number;
  page: number;
  size: number;
  totalPages: number;
}
