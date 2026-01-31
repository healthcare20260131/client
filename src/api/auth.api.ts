import api from "./index";
import { LoginRequest, LoginResponse, User } from "./types";
import { TokenService } from "../services/token.service";

export const AuthApi = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("/auth/login", credentials);
    await TokenService.setTokens(response.data.access_token);

    return response.data;
  },

  async logout(): Promise<void> {
    try {
      await api.post("/auth/logout");
    } finally {
      await TokenService.clearTokens();
    }
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get<User>("/users/profile");
    return response.data;
  },
};
