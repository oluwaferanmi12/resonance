import { useMutation, useQuery } from "@tanstack/react-query";
import {
  forgotPassword,
  getProfile,
  login,
  refresh,
  resetPassword,
} from "../services/auth.service";
import {
  ForgotPasswordPayload,
  LoginPayload,
  LoginResponse,
  RefreshResponse,
  ResetPasswordPayload,
} from "../types/auth.type";

export const useLogin = (
  sc: (val: LoginResponse) => void,
  ec?: (err: any) => void,
) => {
  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useRefresh = (
  sc: (val: RefreshResponse) => void,
  ec?: (err: any) => void,
) => {
  return useMutation({
    mutationFn: () => refresh(),
    onSuccess: sc,
    onError: ec,
  });
};

export const useForgotPassword = (
  sc: () => void,
  ec?: (err: any) => void,
) => {
  return useMutation({
    mutationFn: (payload: ForgotPasswordPayload) => forgotPassword(payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useResetPassword = (
  sc: () => void,
  ec?: (err: any) => void,
) => {
  return useMutation({
    mutationFn: (payload: ResetPasswordPayload) => resetPassword(payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useProfile = () => {
  return useQuery({
    queryKey: ["admin-profile"],
    queryFn: () => getProfile(),
  });
};
