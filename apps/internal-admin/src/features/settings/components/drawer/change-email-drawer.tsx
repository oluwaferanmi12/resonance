"use client";

import { Input } from "@resonance/ui";
import { useSettingsForm } from "../../hooks/useSettingsForm";
import {
  changeEmailSchema,
  ChangeEmailSchema,
} from "../../types/settings.schema";
import { SettingsDrawer } from "./settings-drawer";

interface ChangeEmailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: ChangeEmailSchema) => void;
}

export const ChangeEmailDrawer = ({
  isOpen,
  onClose,
  onSave,
}: ChangeEmailDrawerProps) => {
  const { formData, errors, handleChange, handleSubmit, reset } =
    useSettingsForm(changeEmailSchema, { new_email: "", password: "" }, onSave);

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <SettingsDrawer
      isOpen={isOpen}
      title="Change Email Address"
      heading="You are about to change the email address to your account"
      onClose={handleClose}
      onSubmit={handleSubmit}
    >
      <Input
        label="New Email Address"
        type="email"
        variant2
        placeholder="Enter new email address"
        value={formData.new_email}
        onChange={handleChange("new_email")}
        error={errors.new_email}
      />
      <Input
        label="Password"
        type="password"
        variant2
        placeholder="Enter password"
        value={formData.password}
        onChange={handleChange("password")}
        error={errors.password}
      />
    </SettingsDrawer>
  );
};
