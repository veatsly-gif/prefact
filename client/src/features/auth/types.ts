export interface User {
  id: string;
  email: string;
  displayName: string | null;
  roles: string[];
}

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginResponse {
  user: User;
}
