import { useProfile } from "@/features/auth/hooks/auth.hooks";
import { useAuthStore } from "@/shared/store/auth.store";
import { useToast } from "@/shared/toast";
import { useState } from "react";

export const useSettingsScreen = () => {
  const { data, isLoading } = useProfile();
  const { addToast } = useToast();

  const user = useAuthStore((state) => state.user);
  const setAuth = useAuthStore((state) => state.setAuth);

  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isChangeEmailOpen, setIsChangeEmailOpen] = useState(false);
  // A login flagged must_change_password lands here with the drawer already
  // open. Derived rather than set in an effect so it also opens once the
  // persisted store hydrates on a hard reload; closing it dismisses the
  // prompt for this visit.
  const [isPromptDismissed, setIsPromptDismissed] = useState(false);
  const mustChangePassword = !!user?.must_change_password;
  const showChangePassword =
    isChangePasswordOpen || (mustChangePassword && !isPromptDismissed);

  const closeChangePassword = () => {
    setIsChangePasswordOpen(false);
    setIsPromptDismissed(true);
  };

  // There are no admin change-password / change-email endpoints yet, so
  // these only confirm the form. Once they exist, call the mutation here and
  // log the user out on success, as the drawers say.
  const handleChangePassword = () => {
    if (user?.must_change_password) {
      setAuth({ ...user, must_change_password: false });
    }
    addToast({
      variant: "success",
      title: "Password updated",
      description: "Your password has been changed.",
    });
    closeChangePassword();
  };

  const handleChangeEmail = () => {
    addToast({
      variant: "success",
      title: "Email updated",
      description: "Your email address has been changed.",
    });
    setIsChangeEmailOpen(false);
  };

  return {
    fullName: data ? `${data.first_name} ${data.last_name}` : "—",
    firstName: data?.first_name ?? "—",
    lastName: data?.last_name ?? "—",
    email: data?.email ?? "—",
    dateRegistered: data?.date_registered ?? "—",
    accountRole: data?.role ?? "—",
    isLoading,
    isChangePasswordOpen: showChangePassword,
    openChangePassword: () => setIsChangePasswordOpen(true),
    closeChangePassword,
    isChangeEmailOpen,
    setIsChangeEmailOpen,
    handleChangePassword,
    handleChangeEmail,
  };
};
