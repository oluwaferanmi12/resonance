"use client";

import { useSetBreadcrumb } from "@/context/use-set-breadcrumb";
import { JobStatusTabs } from "@/features/job/components/job-status-tabs";
import { Container, Text } from "@resonance/ui";
import { AgencyBanner } from "../components/agency-banner";
import { BillingTab } from "../components/billing-tab";
import { ChangeEmailDrawer } from "../components/drawer/change-email-drawer";
import { ChangePasswordDrawer } from "../components/drawer/change-password-drawer";
import { EditAccountDrawer } from "../components/drawer/edit-account-drawer";
import { GeneralSettings } from "../components/general-settings";
import { JobTypesTab } from "../components/job-types-tab";
import { useSettingsScreen } from "../hooks/useSettingsScreen";

export const SettingsScreen = () => {
  useSetBreadcrumb([{ label: "Settings", href: "/settings" }]);
  const {
    activeTab,
    setActiveTab,
    firstName,
    lastName,
    email,
    accountInfo,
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
  } = useSettingsScreen();

  return (
    <Container className="h-full flex flex-col pb-6">
      <JobStatusTabs
        tabs={[
          { label: "General Settings", action: () => setActiveTab("general") },
          { label: "Job Types", action: () => setActiveTab("job-types") },
          { label: "Billing", action: () => setActiveTab("billing") },
        ]}
      />

      {activeTab === "general" &&
        (isLoading ? (
          <Text variant="bodySmall" tone="secondary">
            Loading profile…
          </Text>
        ) : (
          <Container className="flex flex-col gap-6">
            <AgencyBanner
              agencyName={businessInfo.agency_name}
              email={email}
              logoUrl={businessInfo.logo_url}
              onEdit={() => setIsEditAccountOpen(true)}
            />
            <GeneralSettings
              firstName={firstName}
              lastName={lastName}
              email={email}
              accountInfo={accountInfo}
              businessInfo={businessInfo}
              onChangePassword={() => setIsChangePasswordOpen(true)}
              onChangeEmail={() => setIsChangeEmailOpen(true)}
            />
          </Container>
        ))}

      {activeTab === "job-types" && <JobTypesTab />}
      {activeTab === "billing" && <BillingTab />}

      <EditAccountDrawer
        isOpen={isEditAccountOpen}
        businessInfo={businessInfo}
        postcode={postcode}
        onClose={() => setIsEditAccountOpen(false)}
        onSave={handleEditAccount}
      />
      <ChangePasswordDrawer
        isOpen={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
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
