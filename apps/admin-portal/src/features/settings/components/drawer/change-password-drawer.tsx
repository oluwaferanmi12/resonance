"use client";

import { PasswordRequirement } from "@/features/auth/components/pword-requirement";
import { PASSWORD_REQUIREMENTS } from "@/features/auth/utils/password-requirements";
import { Container, Input } from "@resonance/ui";
import { useSettingsForm } from "../../hooks/useSettingsForm";
import {
  changePasswordSchema,
  ChangePasswordSchema,
} from "../../types/settings.schema";
import { SettingsDrawer } from "./settings-drawer";

interface ChangePasswordDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: ChangePasswordSchema) => void;
}

export const ChangePasswordDrawer = ({
  isOpen,
  onClose,
  onSave,
}: ChangePasswordDrawerProps) => {
  const { formData, errors, handleChange, handleSubmit, reset } =
    useSettingsForm(
      changePasswordSchema,
      { current_password: "", new_password: "" },
      onSave,
    );

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <SettingsDrawer
      isOpen={isOpen}
      title="Change Password"
      heading="You are about to change the password to your account"
      onClose={handleClose}
      onSubmit={handleSubmit}
    >
      <Input
        label="Current Password"
        type="password"
        variant2
        placeholder="Enter current password"
        value={formData.current_password}
        onChange={handleChange("current_password")}
        error={errors.current_password}
      />
      <Container>
        <Input
          label="New Password"
          type="password"
          variant2
          placeholder="Enter your new password"
          value={formData.new_password}
          onChange={handleChange("new_password")}
          error={errors.new_password}
        />
        <Container className="mt-4 flex items-center gap-2 flex-wrap">
          {PASSWORD_REQUIREMENTS.map((req) => (
            <PasswordRequirement
              key={req.label}
              requirement={req.label}
              passed={req.regex.test(formData.new_password)}
            />
          ))}
        </Container>
      </Container>
    </SettingsDrawer>
  );
};
