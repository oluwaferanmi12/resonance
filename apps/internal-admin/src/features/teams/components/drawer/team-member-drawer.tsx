"use client";

import { Button, Container, Input, Select, SideDrawer, Text } from "@resonance/ui";
import { AddIcon, CheckIcon, CloseIcon } from "@resonance/ui/icons";
import { useTeamMemberDrawer } from "../../hooks/useTeamMemberDrawer";
import { TeamMember, TeamMemberFormValues } from "../../types/team-member.type";
import { ROLE_OPTIONS } from "../../utils/team-members-placeholder";

interface TeamMemberDrawerProps {
  isOpen: boolean;
  // The member being edited; omit to add a new one.
  member?: TeamMember | null;
  onClose: () => void;
  onSubmit: (values: TeamMemberFormValues) => void;
}

const statusOptions = [
  { label: "Active", value: "Active" },
  { label: "Suspended", value: "Suspended" },
];

export const TeamMemberDrawer = ({
  isOpen,
  member = null,
  onClose,
  onSubmit,
}: TeamMemberDrawerProps) => {
  const isEditing = !!member;
  const {
    formData,
    errors,
    handleChange,
    handleRoleChange,
    handleStatusChange,
    handleSubmit,
  } = useTeamMemberDrawer(isOpen, member, onSubmit);

  return (
    <SideDrawer isOpen={isOpen} onClose={onClose} width={460}>
      <Container className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <Container
          as="button"
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg bg-muted flex items-center justify-center"
        >
          <CloseIcon size={20} className="text-primary" />
        </Container>
        <Text variant="h5" tone="primary">
          {isEditing ? "Edit Team Member" : "Add New Team Member"}
        </Text>
      </Container>

      <Container
        as="form"
        noValidate
        onSubmit={handleSubmit}
        className="flex-1 flex flex-col overflow-hidden"
      >
        <Container className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
          <Input
            label="First name"
            required
            variant2
            placeholder="Enter first name"
            value={formData.first_name}
            onChange={handleChange("first_name")}
            error={errors.first_name}
          />
          <Input
            label="Last name"
            required
            variant2
            placeholder="Enter last name"
            value={formData.last_name}
            onChange={handleChange("last_name")}
            error={errors.last_name}
          />
          <Input
            label="Email Address"
            required
            variant2
            type="email"
            placeholder="example@mail.com"
            value={formData.email}
            onChange={handleChange("email")}
            error={errors.email}
          />
          <Select
            label="Role"
            required
            variant2
            placeholder="Select Role"
            options={ROLE_OPTIONS}
            value={formData.role || undefined}
            onChange={handleRoleChange}
            error={errors.role}
          />
          {isEditing && (
            <Select
              label="Status"
              required
              variant2
              options={statusOptions}
              value={formData.status}
              onChange={handleStatusChange}
            />
          )}
        </Container>

        <Container className="border-t border-border px-4 py-4 flex gap-2.5">
          <Button
            type="button"
            className="flex-1"
            variant="neutral"
            onClick={onClose}
          >
            Cancel
          </Button>
          {isEditing ? (
            <Button
              type="submit"
              className="flex-1"
              variant="primary"
              rightIcon={<CheckIcon size={16} className="text-inverted" />}
            >
              Save
            </Button>
          ) : (
            <Button
              type="submit"
              className="flex-1"
              variant="primary"
              leftIcon={<AddIcon size={16} className="text-inverted" />}
            >
              Add Member
            </Button>
          )}
        </Container>
      </Container>
    </SideDrawer>
  );
};
