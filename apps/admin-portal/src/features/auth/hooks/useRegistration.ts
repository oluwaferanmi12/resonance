import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEditAccountForm } from "@/features/settings/hooks/useEditAccountForm";
import { AgencyBusinessInfo } from "@/features/settings/types/settings.type";
import { PLAN_OPTIONS } from "@/features/settings/utils/billing-placeholder";
import { BillingPlan } from "@/features/settings/types/billing.type";
import { registerSchema, RegisterSchema } from "../types/auth.schema";
import { PASSWORD_REQUIREMENTS } from "../utils/password-requirements";

// NOTE: the agency registration flow is UI only for now — each step moves to
// the next once its form is valid. Swap the router.push calls for the
// mutations once the agency endpoints exist.

type RegisterErrors = Partial<Record<keyof RegisterSchema, string>>;

const EMPTY_REGISTER: RegisterSchema = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  role: "",
  password: "",
};

export const useRegisterScreen = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<RegisterSchema>(EMPTY_REGISTER);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const requirements = PASSWORD_REQUIREMENTS.map((rule) => ({
    label: rule.label,
    passed: rule.regex.test(formData.password),
  }));
  const allRequirementsMet = requirements.every((rule) => rule.passed);

  const setField = (field: keyof RegisterSchema, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleChange =
    (field: keyof RegisterSchema) => (e: ChangeEvent<HTMLInputElement>) =>
      setField(field, e.target.value);

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    const result = registerSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: RegisterErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof RegisterSchema;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    if (!allRequirementsMet || !agreedToTerms) return;
    // Same as client-portal: the email rides along in the URL so the verify
    // screen can show it and resend the code.
    router.push(`/verify-email?email=${encodeURIComponent(formData.email)}`);
  };

  return {
    formData,
    errors,
    agreedToTerms,
    setAgreedToTerms,
    requirements,
    allRequirementsMet,
    handleChange,
    handlePhoneChange: (value: string) => setField("phone", value),
    handleRegister,
  };
};

const RESEND_OTP_SECONDS = 50;

export const useVerifyEmailScreen = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";

  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [resendCountdown, setResendCountdown] = useState(RESEND_OTP_SECONDS);

  // Same countdown as the client-portal verify screen.
  useEffect(() => {
    const timer = setInterval(() => {
      setResendCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleVerifyEmail = (e: FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) {
      setOtpError("Please enter the complete 6-digit code.");
      return;
    }
    setOtpError("");
    router.push("/setup-agency");
  };

  const handleResendOtp = () => {
    if (resendCountdown > 0) return;
    setOtpError("");
    setResendCountdown(RESEND_OTP_SECONDS);
  };

  return {
    email,
    otp,
    setOtp: (value: string) => {
      setOtp(value);
      if (otpError) setOtpError("");
    },
    otpError,
    resendCountdown,
    handleVerifyEmail,
    handleResendOtp,
    handleBack: () => router.push("/register"),
  };
};

const EMPTY_AGENCY: AgencyBusinessInfo = {
  agency_name: "",
  business_type: "",
  registration_number: "",
  operating_country: "",
  business_location: "",
  public_liability_insurance: "",
  employers_liability_insurance: "",
};

export const useSetupAgencyScreen = () => {
  const router = useRouter();
  // Same form (and validation) as the Settings "Edit Account" drawer.
  const form = useEditAccountForm(true, EMPTY_AGENCY, "", () =>
    router.push("/choose-plan"),
  );

  return { form, handleBack: () => router.back() };
};

export const useChoosePlanScreen = () => {
  const router = useRouter();

  return {
    plans: PLAN_OPTIONS,
    handleChoosePlan: (plan: BillingPlan) =>
      router.push(`/registration-success?plan=${plan}`),
  };
};

export const useRegistrationSuccessScreen = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const option =
    PLAN_OPTIONS.find((item) => item.plan === searchParams.get("plan")) ??
    PLAN_OPTIONS[0];

  const startDate = new Date();
  startDate.setDate(startDate.getDate() + option.trial_days);

  return {
    trialDays: option.trial_days,
    startDate: startDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    // The agency still has to log in until registration returns a token.
    handleGoToDashboard: () => router.push("/jobs"),
  };
};
