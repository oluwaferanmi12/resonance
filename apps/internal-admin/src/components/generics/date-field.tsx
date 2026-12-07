"use client";

import { Container, Input } from "@resonance/ui";
import { DateIcon } from "@resonance/ui/icons";

const formatDate = (value?: string) => {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year.slice(2)}`;
};

// The shared Input keeps the design's look; a transparent native date input
// sits over it to supply the picker, since the browser's own date field
// doesn't fit in a half-width column. Value is an ISO date (yyyy-mm-dd).
export const DateField = ({
  placeholder,
  value,
  onChange,
}: {
  placeholder: string;
  value?: string;
  onChange: (value: string) => void;
}) => {
  return (
    <Container className="relative flex-1 min-w-0">
      <Input
        placeholder={placeholder}
        variant2
        readOnly
        tabIndex={-1}
        value={formatDate(value)}
        rightIcon={<DateIcon size={18} className="text-secondary" />}
      />
      <input
        type="date"
        aria-label={placeholder}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        onClick={(e) => e.currentTarget.showPicker()}
        className="absolute inset-0 w-full opacity-0 cursor-pointer"
      />
    </Container>
  );
};
