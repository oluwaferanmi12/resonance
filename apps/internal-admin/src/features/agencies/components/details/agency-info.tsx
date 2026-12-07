import {
  DetailsCard,
  DetailsSectionDivider,
} from "@/components/generics/details/details-card";
import { DetailSection } from "@/components/generics/details/detail-section";
import { TableStatus } from "@/components/generics/table/table-status";
import { Container, Tag } from "@resonance/ui";
import { AgencyDetails } from "../../types/agency.type";

export const AgencyInfo = ({ details }: { details: AgencyDetails }) => {
  const { owner, business } = details;

  return (
    <DetailsCard>
      <Container className="py-4">
        <DetailSection
          title="Account information"
          subtitle="Personal and basic Information"
          fields={[
            { label: "First Name", value: owner.first_name },
            { label: "Last Name", value: owner.last_name },
            { label: "Email Address", value: owner.email },
            { label: "Phone Number", value: owner.phone },
            { label: "Role In Agency", value: owner.role_in_agency },
            { label: "Date Registered", value: owner.date_registered },
            {
              label: "Account Role",
              value: <Tag label={owner.account_role} variant="gray" />,
            },
            {
              label: "Account Status",
              value: <TableStatus status={details.status} />,
            },
          ]}
        />
      </Container>

      <DetailsSectionDivider />

      <Container className="py-4">
        <DetailSection
          title="Agency information"
          subtitle="Information about your business"
          fields={[
            { label: "Agency Name", value: details.name },
            {
              label: "Business Type",
              value: <Tag label={business.business_type} variant="blue" />,
            },
            {
              label: "Registration Number",
              value: business.registration_number,
            },
            { label: "Operating Country", value: business.operating_country },
            { label: "Business Location", value: business.business_location },
            {
              label: "Public Liability Insurance",
              value: (
                <Tag
                  label={business.public_liability_insurance}
                  variant="gray"
                />
              ),
            },
            {
              label: "Employers' Liability Insurance",
              value: (
                <Tag
                  label={business.employers_liability_insurance}
                  variant="gray"
                />
              ),
            },
          ]}
        />
      </Container>
    </DetailsCard>
  );
};
