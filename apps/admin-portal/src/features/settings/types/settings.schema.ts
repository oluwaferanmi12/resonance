import { z } from "zod";
import { PASSWORD_REQUIREMENTS } from "@/features/auth/utils/password-requirements";

const passwordSchema = PASSWORD_REQUIREMENTS.reduce(
  (schema, rule) =>
    schema.regex(rule.regex, `Password must include: ${rule.label}`),
  z.string().min(1, "New password is required"),
);

export const changePasswordSchema = z
  .object({
    current_password: z.string().min(1, "Current password is required"),
    new_password: passwordSchema,
  })
  .refine((data) => data.new_password !== data.current_password, {
    path: ["new_password"],
    message: "New password must be different from your current password",
  });

export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;

export const changeEmailSchema = z.object({
  new_email: z
    .string()
    .min(1, "Email address is required")
    .email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type ChangeEmailSchema = z.infer<typeof changeEmailSchema>;

export const editAccountSchema = z.object({
  agency_name: z.string().trim().min(1, "Agency name is required"),
  business_type: z.string().min(1, "Business type is required"),
  registration_number: z
    .string()
    .trim()
    .min(1, "Registration number is required"),
  operating_country: z.string().min(1, "Operating country is required"),
  postcode: z.string().min(1, "Postcode is required"),
  business_location: z.string().min(1, "Address is required"),
  public_liability_insurance: z.enum(["YES", "NO"], {
    message: "Select an option",
  }),
  employers_liability_insurance: z.enum(["YES", "NO", "Not Applicable"], {
    message: "Select an option",
  }),
});

export type EditAccountSchema = z.infer<typeof editAccountSchema>;
