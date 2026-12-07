"use client";

import { Container, Input, Radio, Select, Text } from "@resonance/ui";
import { useEditAccountForm } from "../hooks/useEditAccountForm";
import {
  ADDRESSES_BY_POSTCODE,
  BUSINESS_TYPE_OPTIONS,
  OPERATING_COUNTRY_OPTIONS,
  POSTCODE_OPTIONS,
} from "../utils/settings-placeholder";
import { AgencyLogoUpload } from "./agency-logo-upload";

interface AgencyDetailsFieldsProps {
  form: ReturnType<typeof useEditAccountForm>;
  // Grey inputs inside drawers; white ones on the auth screens.
  variant2?: boolean;
}

const FieldLabel = ({ label }: { label: string }) => (
  <Container as="label" className="flex items-center gap-0.5 mb-3">
    <Text variant="bodySmall" className="text-primary">
      {label}
    </Text>
    <Text variant="bodySmall" className="text-danger-text-icons">
      *
    </Text>
  </Container>
);

const FieldError = ({ error }: { error?: string }) =>
  error ? (
    <Text variant="bodyXSmall" className="text-danger-text-icons mt-2">
      {error}
    </Text>
  ) : null;

// Same radio-in-a-muted-card treatment as the Create Job drawer.
const RadioOption = ({
  label,
  checked,
  onSelect,
  variant2,
}: {
  label: string;
  checked: boolean;
  onSelect: () => void;
  variant2?: boolean;
}) => (
  <Container
    className={`flex-1 py-2.5 px-3 rounded-xl ${variant2 ? "bg-muted" : "bg-surface"}`}
  >
    <Radio
      label={label}
      showBackground={false}
      checked={checked}
      onChange={onSelect}
    />
  </Container>
);

// The agency details form, shared by the Settings "Edit Account" drawer and
// the "Set up your agency" registration step.
export const AgencyDetailsFields = ({
  form,
  variant2 = false,
}: AgencyDetailsFieldsProps) => {
  const {
    formData,
    errors,
    logoPreview,
    setField,
    handleInput,
    handlePostcodeChange,
    handleLogoChange,
  } = form;

  const addressOptions = (ADDRESSES_BY_POSTCODE[formData.postcode] ?? []).map(
    (address) => ({ label: address, value: address }),
  );

  return (
    <>
      <Container>
        <FieldLabel label="Agency Logos" />
        <AgencyLogoUpload
          previewUrl={logoPreview}
          onChange={handleLogoChange}
          error={errors.logo}
        />
      </Container>

      <Input
        label="Agency Name"
        required
        variant2={variant2}
        placeholder="Enter your agency name"
        value={formData.agency_name}
        onChange={handleInput("agency_name")}
        error={errors.agency_name}
      />

      <Select
        label="Business Type"
        required
        variant2={variant2}
        placeholder="Select your business type"
        options={BUSINESS_TYPE_OPTIONS}
        value={formData.business_type}
        onChange={(value) => setField("business_type", value)}
        error={errors.business_type}
      />

      <Input
        label="Company registration number"
        required
        variant2={variant2}
        placeholder="Enter your registration number"
        value={formData.registration_number}
        onChange={handleInput("registration_number")}
        error={errors.registration_number}
      />

      <Select
        label="Operating Country"
        required
        variant2={variant2}
        placeholder="Select your operating country"
        options={OPERATING_COUNTRY_OPTIONS}
        value={formData.operating_country}
        onChange={(value) => setField("operating_country", value)}
        error={errors.operating_country}
      />

      <Container className="flex flex-col gap-3 pb-4 border-b border-border">
        <Select
          label="Business Location"
          required
          variant2={variant2}
          placeholder="Select your postcode"
          options={POSTCODE_OPTIONS}
          value={formData.postcode}
          onChange={handlePostcodeChange}
          error={errors.postcode}
        />
        <Select
          variant2={variant2}
          placeholder="Select your address"
          options={addressOptions}
          value={formData.business_location}
          onChange={(value) => setField("business_location", value)}
          error={errors.business_location}
          disabled={!formData.postcode}
        />
      </Container>

      <Container>
        <FieldLabel label="Public Liability Insurance" />
        <Container className="flex gap-3">
          {(["YES", "NO"] as const).map((option) => (
            <RadioOption
              key={option}
              label={option}
              checked={formData.public_liability_insurance === option}
              variant2={variant2}
              onSelect={() => setField("public_liability_insurance", option)}
            />
          ))}
        </Container>
        <FieldError error={errors.public_liability_insurance} />
      </Container>

      <Container>
        <FieldLabel label="Employers' Liability Insurance" />
        <Container className="grid grid-cols-2 gap-3">
          {(["YES", "NO"] as const).map((option) => (
            <RadioOption
              key={option}
              label={option}
              checked={formData.employers_liability_insurance === option}
              variant2={variant2}
              onSelect={() => setField("employers_liability_insurance", option)}
            />
          ))}
          <RadioOption
            label="Not applicable"
            checked={
              formData.employers_liability_insurance === "Not Applicable"
            }
            variant2={variant2}
            onSelect={() =>
              setField("employers_liability_insurance", "Not Applicable")
            }
          />
        </Container>
        <FieldError error={errors.employers_liability_insurance} />
      </Container>
    </>
  );
};
