"use client";

import {
  EditAccountValues,
  useEditAccountForm,
} from "../../hooks/useEditAccountForm";
import { AgencyBusinessInfo } from "../../types/settings.type";
import { AgencyDetailsFields } from "../agency-details-fields";
import { SettingsDrawer } from "./settings-drawer";

interface EditAccountDrawerProps {
  isOpen: boolean;
  businessInfo: AgencyBusinessInfo;
  postcode: string;
  onClose: () => void;
  onSave: (values: EditAccountValues) => void;
}

export const EditAccountDrawer = ({
  isOpen,
  businessInfo,
  postcode,
  onClose,
  onSave,
}: EditAccountDrawerProps) => {
  const form = useEditAccountForm(isOpen, businessInfo, postcode, onSave);

  return (
    <SettingsDrawer
      isOpen={isOpen}
      title="Edit Account"
      onClose={onClose}
      onSubmit={form.handleSubmit}
    >
      <AgencyDetailsFields form={form} variant2 />
    </SettingsDrawer>
  );
};
