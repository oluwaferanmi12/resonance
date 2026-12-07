"use client";

import { Checkbox, Container, Text } from "@resonance/ui";
import { CloseIcon } from "@resonance/ui/icons";

interface JobTypeChecklistRowProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
  onRemove: () => void;
}

// Same look as the job details checklist item, but editable and removable.
export const JobTypeChecklistRow = ({
  label,
  checked,
  onToggle,
  onRemove,
}: JobTypeChecklistRowProps) => {
  return (
    <Container
      className={`${checked ? "bg-brand-tertiary-bg-light border-brand-tertiary-border" : "bg-background border-border"} border rounded-xl px-3 py-2.5 w-full flex items-center gap-3`}
    >
      <Checkbox checked={checked} onChange={onToggle} />
      <Text variant="bodySmall" tone="primary" className="flex-1 min-w-0">
        {label}
      </Text>
      <Container
        as="button"
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="p-1 shrink-0"
      >
        <CloseIcon size={18} className="text-danger-text-icons" />
      </Container>
    </Container>
  );
};
