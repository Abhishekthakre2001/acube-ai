
import axiosInstance from "@/src/lib/axios";
import type {
  AuthUser,
  LoginPayload,
  LoginResponse,
} from "@/src/types/auth";

export interface MeResponse {
  success?: boolean;
  user?: AuthUser;
  data?: AuthUser | { user?: AuthUser };
}

export const authService = {
  login: async (
    payload: LoginPayload
  ): Promise<LoginResponse> => {
    const response =
      await axiosInstance.post<LoginResponse>(
        "/auth/login",
        payload
      );

    return response.data;
  },

  me: async (): Promise<AuthUser | null> => {
    const response = await axiosInstance.get<MeResponse | AuthUser>("/auth/me");
    const body = response.data;
    if ("user" in body && body.user) return body.user;
    if ("data" in body && body.data) {
      if ("user" in body.data && body.data.user) return body.data.user;
      if ("email" in body.data || "role" in body.data) return body.data as AuthUser;
    }
    if ("email" in body || "role" in body) return body as AuthUser;
    return null;
  },

  logout: async (): Promise<void> => {
    try {
      await axiosInstance.post("/auth/logout", {});
    } catch {
      // Ignore network/token errors on logout; client token will still be cleared.
    } finally {
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("auth_token");
      }
    }
  },
};
