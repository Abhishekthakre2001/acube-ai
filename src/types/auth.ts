
export interface LoginPayload {
  email: string;
  password: string;
}

// Adjust these fields to match your backend response.
export interface AuthUser {
  _id?: string;
  id?: string;
  name?: string;
  email: string;
  role?: string;
}

export interface LoginResponse {
  success?: boolean;
  message?: string;
  token?: string;
  accessToken?: string;
  user?: AuthUser;
  data?: {
    token?: string;
    accessToken?: string;
    user?: AuthUser;
  };
}
