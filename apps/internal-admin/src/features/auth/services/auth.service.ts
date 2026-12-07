import { apiClient } from "@/lib/axios";
import { authClient } from "@/lib/auth-client";
import { useAuthStore } from "@/shared/store/auth.store";
import {
  AdminProfile,
  ForgotPasswordPayload,
  LoginPayload,
  LoginResponse,
  RefreshResponse,
  ResetPasswordPayload,
} from "../types/auth.type";

export const login = async (
  payload: LoginPayload,
): Promise<LoginResponse> => {
  const result = await authClient.post("/internal-admin/login", payload);
  return result.data;
};

export const refresh = async (): Promise<RefreshResponse> => {
  const token = useAuthStore.getState().user?.access_token;
  const result = await authClient.get("/internal-admin/refresh", {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  return result.data;
};

export const getProfile = async (): Promise<AdminProfile> => {
  const result = await apiClient.get("/internal-admin/profile");
  return result.data;
};

export const forgotPassword = async (payload: ForgotPasswordPayload) => {
  const result = await authClient.post(
    "/internal-admin/forget-password",
    payload,
  );
  return result.data;
};

export const resetPassword = async (payload: ResetPasswordPayload) => {
  const result = await authClient.post(
    "/internal-admin/reset-password",
    payload,
  );
  return result.data;
};
