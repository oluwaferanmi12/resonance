import { z } from "zod";

export const suspendAgencySchema = z.object({
  reason: z.string().min(1, "Please select a reason"),
  description: z.string().trim().min(1, "Description is required"),
});

export type SuspendAgencySchema = z.infer<typeof suspendAgencySchema>;
