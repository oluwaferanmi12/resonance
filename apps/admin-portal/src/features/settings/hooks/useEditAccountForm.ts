import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import {
  editAccountSchema,
  EditAccountSchema,
} from "../types/settings.schema";
import { AgencyBusinessInfo } from "../types/settings.type";

type FormValues = Record<keyof EditAccountSchema, string>;
type FormErrors = Partial<Record<keyof EditAccountSchema | "logo", string>>;

export interface EditAccountValues extends EditAccountSchema {
  logo: File | null;
}

const toFormValues = (
  info: AgencyBusinessInfo,
  postcode: string,
): FormValues => ({
  agency_name: info.agency_name,
  business_type: info.business_type,
  registration_number: info.registration_number,
  operating_country: info.operating_country,
  postcode,
  business_location: info.business_location,
  public_liability_insurance: info.public_liability_insurance,
  employers_liability_insurance: info.employers_liability_insurance,
});

export const useEditAccountForm = (
  isOpen: boolean,
  businessInfo: AgencyBusinessInfo,
  postcode: string,
  onSubmit: (values: EditAccountValues) => void,
) => {
  const [formData, setFormData] = useState<FormValues>(() =>
    toFormValues(businessInfo, postcode),
  );
  const [logo, setLogo] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | undefined>(
    businessInfo.logo_url,
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [wasOpen, setWasOpen] = useState(isOpen);

  // Each time the drawer opens, start from the agency's current details.
  // Adjusted during render rather than in an effect (react-hooks lint rule).
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setFormData(toFormValues(businessInfo, postcode));
      setLogo(null);
      setLogoPreview(businessInfo.logo_url);
      setErrors({});
    }
  }

  // Free the object URL made for a picked file once it's replaced.
  useEffect(() => {
    if (!logo || !logoPreview?.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(logoPreview);
  }, [logo, logoPreview]);

  const clearError = (field: keyof FormErrors) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  const setField = (field: keyof FormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    clearError(field);
  };

  const handleInput =
    (field: keyof FormValues) => (e: ChangeEvent<HTMLInputElement>) =>
      setField(field, e.target.value);

  // A new postcode means a new address list, so the old address goes.
  const handlePostcodeChange = (value: string) => {
    setFormData((prev) => ({ ...prev, postcode: value, business_location: "" }));
    clearError("postcode");
  };

  const handleLogoChange = (file: File | null) => {
    setLogo(file);
    setLogoPreview(file ? URL.createObjectURL(file) : undefined);
    clearError("logo");
  };

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();

    const result = editAccountSchema.safeParse(formData);
    const fieldErrors: FormErrors = {};

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof EditAccountSchema;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
    }
    if (!logoPreview) fieldErrors.logo = "Agency logo is required";

    if (!result.success || fieldErrors.logo) {
      setErrors(fieldErrors);
      return;
    }

    onSubmit({ ...result.data, logo });
  };

  return {
    formData,
    errors,
    logoPreview,
    setField,
    handleInput,
    handlePostcodeChange,
    handleLogoChange,
    handleSubmit,
  };
};
