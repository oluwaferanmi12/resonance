"use client";

import { DetailsSectionDivider } from "@/components/generics/details/details-card";
import { DetailSection } from "@/components/generics/details/detail-section";
import { useSetBreadcrumb } from "@/context/use-set-breadcrumb";
import { Container, Tag, Text } from "@resonance/ui";
import { UserIcon } from "@resonance/ui/icons";
import { ChangeEmailDrawer } from "../components/drawer/change-email-drawer";
import { ChangePasswordDrawer } from "../components/drawer/change-password-drawer";
import { SettingsLink } from "../components/settings-link";
import { useSettingsScreen } from "../hooks/useSettingsScreen";

export const SettingsScreen = () => {
  useSetBreadcrumb([{ label: "Settings", href: "/settings" }]);
  const {
    fullName,
    firstName,
    lastName,
    email,
    dateRegistered,
    accountRole,
    isLoading,
    isChangePasswordOpen,
    openChangePassword,
    closeChangePassword,
    isChangeEmailOpen,
    setIsChangeEmailOpen,
    handleChangePassword,
    handleChangeEmail,
  } = useSettingsScreen();

  if (isLoading) {
    return (
      <Container>
        <Text variant="bodySmall" tone="secondary">
          Loading profile…
        </Text>
      </Container>
    );
  }

  return (
    <Container className="flex flex-col gap-6 pb-6">
      <Container className="bg-background rounded-2xl px-4 py-4 flex items-center gap-3">
        <Container className="w-12 h-12 rounded-full bg-brand-tertiary-bg-bold flex items-center justify-center shrink-0">
          <UserIcon size={24} className="text-primary" />
        </Container>
        <Container>
          <Text variant="h5" tone="primary">
            {fullName}
          </Text>
          <Text variant="bodySmall" tone="secondary">
            {email}
          </Text>
        </Container>
      </Container>

      <Container className="px-4">
        <Container className="py-4">
          <DetailSection
            title="Account information"
            subtitle="Personal and basic Information"
            fields={[
              { label: "First Name", value: firstName },
              { label: "Last Name", value: lastName },
              { label: "Email Address", value: email },
              { label: "Date Registered", value: dateRegistered },
              {
                label: "Account Status",
                value: <Tag label={accountRole} variant="gray" />,
              },
            ]}
          />
        </Container>

        <DetailsSectionDivider />

        <Container className="py-4">
          <DetailSection
            title="Account Settings"
            subtitle="Change password and email"
            fields={[
              {
                label: "Password",
                value: (
                  <SettingsLink
                    label="Change Password"
                    onClick={openChangePassword}
                  />
                ),
              },
              {
                label: "Email Address",
                value: (
                  <SettingsLink
                    label="Change Email"
                    onClick={() => setIsChangeEmailOpen(true)}
                  />
                ),
              },
            ]}
          />
        </Container>

        <DetailsSectionDivider />
      </Container>

      <ChangePasswordDrawer
        isOpen={isChangePasswordOpen}
        onClose={closeChangePassword}
        onSave={handleChangePassword}
      />
      <ChangeEmailDrawer
        isOpen={isChangeEmailOpen}
        onClose={() => setIsChangeEmailOpen(false)}
        onSave={handleChangeEmail}
      />
    </Container>
  );
};
