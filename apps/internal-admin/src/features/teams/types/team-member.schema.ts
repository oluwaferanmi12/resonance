import { z } from "zod";

export const teamMemberSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required"),
  last_name: z.string().trim().min(1, "Last name is required"),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .email("Enter a valid email address"),
  role: z.string().min(1, "Please select a role"),
  status: z.enum(["Active", "Suspended"]),
});

export type TeamMemberSchema = z.infer<typeof teamMemberSchema>;
