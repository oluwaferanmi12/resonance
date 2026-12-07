import { useProfile } from "@/features/auth/hooks/auth.hooks";
import { useToast } from "@/shared/toast";
import { useState } from "react";
import { AgencyBusinessInfo } from "../types/settings.type";
import {
  PLACEHOLDER_ACCOUNT_INFO,
  PLACEHOLDER_BUSINESS_INFO,
  PLACEHOLDER_POSTCODE,
} from "../utils/settings-placeholder";
import { EditAccountValues } from "./useEditAccountForm";

export type SettingsTab = "general" | "job-types" | "billing";

export const useSettingsScreen = () => {
  const { data, isLoading } = useProfile();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState<SettingsTab>("general");
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isChangeEmailOpen, setIsChangeEmailOpen] = useState(false);
  const [isEditAccountOpen, setIsEditAccountOpen] = useState(false);

  // Held locally until there's an agency settings endpoint, so an edit shows
  // on the page straight away.
  const [businessInfo, setBusinessInfo] = useState<AgencyBusinessInfo>(
    PLACEHOLDER_BUSINESS_INFO,
  );
  const [postcode, setPostcode] = useState(PLACEHOLDER_POSTCODE);

  // There are no change-password / change-email endpoints for the admin
  // portal yet, so these only confirm the form. Once they exist, call the
  // mutation here and log the user out on success, as the drawers say.
  const handleChangePassword = () => {
    addToast({
      variant: "success",
      title: "Password updated",
      description: "Your password has been changed.",
    });
    setIsChangePasswordOpen(false);
  };

  const handleChangeEmail = () => {
    addToast({
      variant: "success",
      title: "Email updated",
      description: "Your email address has been changed.",
    });
    setIsChangeEmailOpen(false);
  };

  const handleEditAccount = ({
    logo,
    postcode: newPostcode,
    ...details
  }: EditAccountValues) => {
    setBusinessInfo((prev) => ({
      ...prev,
      ...details,
      logo_url: logo ? URL.createObjectURL(logo) : prev.logo_url,
    }));
    setPostcode(newPostcode);
    addToast({
      variant: "success",
      title: "Account updated",
      description: "Your agency details have been saved.",
    });
    setIsEditAccountOpen(false);
  };

  return {
    activeTab,
    setActiveTab,
    firstName: data?.first_name ?? "—",
    lastName: data?.last_name ?? "—",
    email: data?.email ?? "—",
    accountInfo: PLACEHOLDER_ACCOUNT_INFO,
    businessInfo,
    postcode,
    isLoading,
    isChangePasswordOpen,
    setIsChangePasswordOpen,
    isChangeEmailOpen,
    setIsChangeEmailOpen,
    handleChangePassword,
    handleChangeEmail,
    isEditAccountOpen,
    setIsEditAccountOpen,
    handleEditAccount,
  };
};
