import { TableStatus } from "@/components/generics/table/table-status";
import { CleanerSectionDivider } from "@/features/cleaners/components/cleaner-section-divider";
import { DetailSection } from "@/features/cleaners/components/cleaner-tabs/detail-section";
import { InnerCleanerTabWrapper } from "@/features/cleaners/components/cleaner-tabs/inner-cleaner-tab-wrapper";
import { Container, Tag } from "@resonance/ui";
import { AgencyAccountInfo, AgencyBusinessInfo } from "../types/settings.type";
import { SettingsLink } from "./settings-link";

interface GeneralSettingsProps {
  firstName: string;
  lastName: string;
  email: string;
  accountInfo: AgencyAccountInfo;
  businessInfo: AgencyBusinessInfo;
  onChangePassword: () => void;
  onChangeEmail: () => void;
}

export const GeneralSettings = ({
  firstName,
  lastName,
  email,
  accountInfo,
  businessInfo,
  onChangePassword,
  onChangeEmail,
}: GeneralSettingsProps) => {
  return (
    <Container className="px-6">
      <InnerCleanerTabWrapper>
        <DetailSection
          title="Account information"
          subtitle="Personal and basic Information"
          fields={[
            { label: "First Name", value: firstName },
            { label: "Last Name", value: lastName },
            { label: "Email Address", value: email },
            { label: "Phone Number", value: accountInfo.phone },
            { label: "Role In Agency", value: accountInfo.role_in_agency },
            { label: "Date Registered", value: accountInfo.date_registered },
            {
              label: "Account Role",
              value: <Tag label={accountInfo.account_role} variant="gray" />,
            },
            {
              label: "Account Status",
              value: <TableStatus status={accountInfo.account_status} />,
            },
          ]}
        />
      </InnerCleanerTabWrapper>

      <InnerCleanerTabWrapper>
        <DetailSection
          title="Agency information"
          subtitle="Information about your business"
          fields={[
            { label: "Agency Name", value: businessInfo.agency_name },
            {
              label: "Business Type",
              value: <Tag label={businessInfo.business_type} variant="blue" />,
            },
            {
              label: "Registration Number",
              value: businessInfo.registration_number,
            },
            {
              label: "Operating Country",
              value: businessInfo.operating_country,
            },
            {
              label: "Business Location",
              value: businessInfo.business_location,
            },
            {
              label: "Public Liability Insurance",
              value: (
                <Tag
                  label={businessInfo.public_liability_insurance}
                  variant="gray"
                />
              ),
            },
            {
              label: "Employers' Liability Insurance",
              value: (
                <Tag
                  label={businessInfo.employers_liability_insurance}
                  variant="gray"
                />
              ),
            },
          ]}
        />
      </InnerCleanerTabWrapper>

      <CleanerSectionDivider />

      <InnerCleanerTabWrapper>
        <DetailSection
          title="Account Settings"
          subtitle="Change password and email"
          fields={[
            {
              label: "Password",
              value: (
                <SettingsLink
                  label="Change Password"
                  onClick={onChangePassword}
                />
              ),
            },
            {
              label: "Email Address",
              value: (
                <SettingsLink label="Change Email" onClick={onChangeEmail} />
              ),
            },
          ]}
        />
      </InnerCleanerTabWrapper>

      <CleanerSectionDivider />
    </Container>
  );
};
