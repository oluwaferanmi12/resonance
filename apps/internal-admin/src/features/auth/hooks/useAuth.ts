import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForgotPassword, useLogin, useResetPassword } from "./auth.hooks";
import { LoginPayload } from "../types/auth.type";
import { emailSchema, loginSchema, passwordSchema } from "../types/auth.schema";
import { useAuthStore } from "@/shared/store/auth.store";
import { useToast } from "@/shared/toast";

export const PASSWORD_REQUIREMENTS = [
  { label: "Uppercase", regex: /[A-Z]/ },
  { label: "Lowercase", regex: /[a-z]/ },
  { label: "Number", regex: /[0-9]/ },
  { label: "Special character", regex: /[!@#$%^&*(),.?":{}|<>]/ },
  { label: "6 characters", regex: /.{6,}/ },
];

const getErrorMessage = (e: any, fallback: string) => {
  const detail = e?.response?.data?.detail;
  return typeof detail === "string" && detail ? detail : fallback;
};

type LoginErrors = Partial<Record<keyof LoginPayload, string>>;

export const useLoginScreen = () => {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const { addToast } = useToast();

  const [formData, setFormData] = useState<LoginPayload>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<LoginErrors>({});

  const { mutate, isPending } = useLogin(
    (data) => {
      setAuth({
        access_token: data.access_token,
        token_type: data.token_type,
        must_change_password: data.must_change_password,
      });
      // Settings opens the Change Password drawer while this flag is set.
      router.replace(data.must_change_password ? "/settings" : "/dashboard");
    },
    (e) => {
      const detail = e?.response?.data?.detail;
      const message =
        typeof detail === "string" && detail
          ? detail
          : "Invalid email or password. Please try again.";

      addToast({
        variant: "error",
        title: "Login failed",
        description: message,
      });
    },
  );

  const handleChange =
    (field: keyof LoginPayload) => (e: ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();

    const result = loginSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: LoginErrors = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as keyof LoginPayload;
        if (!fieldErrors[field]) {
          fieldErrors[field] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    mutate(formData);
  };

  return {
    formData,
    errors,
    handleChange,
    handleLogin,
    isPending,
  };
};

export const useForgotPasswordScreen = () => {
  const router = useRouter();
  const { addToast } = useToast();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const { mutate, isPending } = useForgotPassword(
    () => {
      addToast({
        variant: "success",
        title: "Reset link sent",
        description: "Password reset link sent to email",
        duration: 10000,
      });
      router.replace("/login");
    },
    (e) => {
      addToast({
        variant: "error",
        title: "Could not send reset link",
        description: getErrorMessage(
          e,
          "Something went wrong. Please try again.",
        ),
      });
    },
  );

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (emailError) setEmailError("");
  };

  const handleForgotPassword = (e: FormEvent) => {
    e.preventDefault();

    const result = emailSchema.safeParse(email);

    if (!result.success) {
      setEmailError(result.error.issues[0].message);
      return;
    }

    mutate({
      email,
      reset_password_link: `${window.location.origin}/reset-password`,
    });
  };

  return {
    email,
    emailError,
    handleEmailChange,
    handleForgotPassword,
    isPending,
  };
};

export const useResetPasswordScreen = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const { addToast } = useToast();

  const [newPassword, setNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const { mutate, isPending } = useResetPassword(
    () => {
      router.replace("/reset-success");
    },
    (e) => {
      addToast({
        variant: "error",
        title: "Reset failed",
        description: getErrorMessage(
          e,
          "Something went wrong. Please try again.",
        ),
      });
    },
  );

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNewPassword(e.target.value);
    if (passwordError) setPasswordError("");
  };

  const handleResetPassword = (e: FormEvent) => {
    e.preventDefault();

    const result = passwordSchema.safeParse(newPassword);

    if (!result.success) {
      setPasswordError(result.error.issues[0].message);
      return;
    }

    if (!token) {
      addToast({
        variant: "error",
        title: "Invalid reset link",
        description: "Please use the link from your password reset email.",
      });
      return;
    }

    mutate({ new_password: newPassword, token });
  };

  const requirements = PASSWORD_REQUIREMENTS.map((req) => ({
    label: req.label,
    passed: req.regex.test(newPassword),
  }));

  return {
    newPassword,
    passwordError,
    isPending,
    requirements,
    handlePasswordChange,
    handleResetPassword,
  };
};
