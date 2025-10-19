export interface User {
  id: string;
  name: string;
  login: string;
  password: string;
  createdAt: string;
}

export interface AuthUser {
  login: string;
  password: string;
}

export interface CreateUserData {
  name: string;
  login: string;
  password: string;
  confirmPassword: string;
}
