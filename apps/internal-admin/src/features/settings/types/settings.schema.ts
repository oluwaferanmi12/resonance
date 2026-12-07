import { emailSchema, passwordSchema } from "@/features/auth/types/auth.schema";
import { z } from "zod";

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
  new_email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

export type ChangeEmailSchema = z.infer<typeof changeEmailSchema>;
