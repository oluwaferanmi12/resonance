import { ChangeEvent, FormEvent, useState } from "react";
import { z } from "zod";

// Shared form state for the settings drawers: field values, per-field zod
// errors, and a reset so a closed drawer reopens empty.
export const useSettingsForm = <T extends Record<string, string>>(
  schema: z.ZodType<T>,
  initialValues: T,
  onSubmit: (values: T) => void,
) => {
  const [formData, setFormData] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const reset = () => {
    setFormData(initialValues);
    setErrors({});
  };

  const handleChange =
    (field: keyof T) => (e: ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();

    const result = schema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof T, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof T;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    onSubmit(result.data);
    reset();
  };

  return { formData, errors, handleChange, handleSubmit, reset };
};
