import { ChangeEvent, KeyboardEvent, useState } from "react";
import { JobTypeFormValues, JobTypeItem } from "../types/job-type.type";

const EMPTY_FORM: JobTypeFormValues = {
  name: "",
  icon: "",
  checklist: [],
  is_active: true,
};

const toFormValues = (jobType: JobTypeItem | null): JobTypeFormValues =>
  jobType
    ? {
        name: jobType.name,
        icon: jobType.icon,
        checklist: jobType.checklist.map((item) => ({ ...item })),
        is_active: jobType.is_active,
      }
    : EMPTY_FORM;

export const useJobTypeForm = (
  isOpen: boolean,
  jobType: JobTypeItem | null,
  onSubmit: (values: JobTypeFormValues) => void,
) => {
  const [formData, setFormData] = useState<JobTypeFormValues>(() =>
    toFormValues(jobType),
  );
  const [checklistInput, setChecklistInput] = useState("");
  const [wasOpen, setWasOpen] = useState(isOpen);

  // Each time the drawer opens, start from the job type being edited (or an
  // empty form). Adjusted during render rather than in an effect.
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setFormData(toFormValues(jobType));
      setChecklistInput("");
    }
  }

  const trimmedInput = checklistInput.trim();
  const isDuplicate = formData.checklist.some(
    (item) => item.label.toLowerCase() === trimmedInput.toLowerCase(),
  );
  const canAddChecklist = !!trimmedInput && !isDuplicate;

  const addChecklistItem = () => {
    if (!canAddChecklist) return;
    setFormData((prev) => ({
      ...prev,
      checklist: [...prev.checklist, { label: trimmedInput, enabled: true }],
    }));
    setChecklistInput("");
  };

  const handleChecklistKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    // Enter adds the item instead of submitting the whole form.
    e.preventDefault();
    addChecklistItem();
  };

  const toggleChecklistItem = (label: string) =>
    setFormData((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.label === label ? { ...item, enabled: !item.enabled } : item,
      ),
    }));

  const removeChecklistItem = (label: string) =>
    setFormData((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((item) => item.label !== label),
    }));

  // Save stays disabled (as in the design) until there's a name, an icon and
  // at least one ticked checklist item.
  const canSave =
    !!formData.name.trim() &&
    !!formData.icon &&
    formData.checklist.some((item) => item.enabled);

  const handleSubmit = () => {
    if (!canSave) return;
    onSubmit({ ...formData, name: formData.name.trim() });
  };

  return {
    formData,
    checklistInput,
    canAddChecklist,
    canSave,
    handleNameChange: (e: ChangeEvent<HTMLInputElement>) =>
      setFormData((prev) => ({ ...prev, name: e.target.value })),
    // Only the edit drawer shows a Status field; new job types start active.
    handleStatusChange: (value: string) =>
      setFormData((prev) => ({ ...prev, is_active: value === "active" })),
    handleIconSelect: (icon: string) =>
      setFormData((prev) => ({ ...prev, icon })),
    handleChecklistInputChange: (e: ChangeEvent<HTMLInputElement>) =>
      setChecklistInput(e.target.value),
    handleChecklistKeyDown,
    addChecklistItem,
    toggleChecklistItem,
    removeChecklistItem,
    handleSubmit,
  };
};
