import { User } from "@/src/models/user.models";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginErrorResponse {
  statusCode: number;
  message: string;
  error?: string;
  errors?: Record<string, string[]>;
}

export interface LoginResponse {
  // data: {
  //   id: number;
  //   email: string;
  //   name: string;
  // };
  data: User;
  access_token: string;
  token_type: string;
}
