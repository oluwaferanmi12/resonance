import { ChangeEvent, FormEvent, useState } from "react";
import { teamMemberSchema } from "../types/team-member.schema";
import {
  TeamMember,
  TeamMemberFormValues,
} from "../types/team-member.type";

type TeamMemberErrors = Partial<Record<keyof TeamMemberFormValues, string>>;

const toFormValues = (member: TeamMember | null): TeamMemberFormValues => ({
  first_name: member?.first_name ?? "",
  last_name: member?.last_name ?? "",
  email: member?.email ?? "",
  role: member?.role ?? "",
  status: member?.status ?? "Active",
});

export const useTeamMemberDrawer = (
  isOpen: boolean,
  member: TeamMember | null,
  onSubmit: (values: TeamMemberFormValues) => void,
) => {
  const [formData, setFormData] = useState<TeamMemberFormValues>(() =>
    toFormValues(member),
  );
  const [errors, setErrors] = useState<TeamMemberErrors>({});
  const [openedFor, setOpenedFor] = useState({ isOpen, member });

  // Reset to the member being edited (or a blank form) each time the drawer
  // opens, so a cancelled edit doesn't leak into the next one. Adjusted
  // during render rather than in an effect, per React's guidance.
  if (openedFor.isOpen !== isOpen || openedFor.member !== member) {
    setOpenedFor({ isOpen, member });
    if (isOpen) {
      setFormData(toFormValues(member));
      setErrors({});
    }
  }

  const clearError = (field: keyof TeamMemberFormValues) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleChange =
    (field: "first_name" | "last_name" | "email") =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      clearError(field);
    };

  const handleRoleChange = (value?: string) => {
    setFormData((prev) => ({ ...prev, role: value ?? "" }));
    clearError("role");
  };

  const handleStatusChange = (value?: string) => {
    setFormData((prev) => ({
      ...prev,
      status: value === "Suspended" ? "Suspended" : "Active",
    }));
  };

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();

    const result = teamMemberSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: TeamMemberErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof TeamMemberFormValues;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    onSubmit(result.data);
  };

  return {
    formData,
    errors,
    handleChange,
    handleRoleChange,
    handleStatusChange,
    handleSubmit,
  };
};
