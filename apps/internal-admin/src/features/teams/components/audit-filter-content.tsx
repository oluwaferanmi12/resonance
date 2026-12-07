"use client";

import { DateField } from "@/components/generics/date-field";
import { Button, Container, Select, Text } from "@resonance/ui";
import { useState } from "react";
import { AuditFilters } from "../types/audit.type";
import {
  ACTION_OPTIONS,
  FEATURE_OPTIONS,
  MEMBER_OPTIONS,
} from "../utils/audit-placeholder";

interface AuditFilterContentProps {
  value: AuditFilters;
  onApply: (filters: AuditFilters) => void;
  onCancel: () => void;
  onSave: () => void;
}

const FilterLabel = ({
  label,
  onClear,
}: {
  label: string;
  onClear: () => void;
}) => (
  <Container className="flex items-center justify-between mb-2">
    <Text variant="bodyXSmall" tone="primary">
      {label}
    </Text>
    <Container as="button" type="button" onClick={onClear}>
      <Text variant="bodyXSmall" tone="danger">
        Clear
      </Text>
    </Container>
  </Container>
);

const SELECT_FIELDS: {
  key: "member" | "feature" | "action";
  label: string;
  options: { label: string; value: string }[];
}[] = [
  { key: "member", label: "Team Member", options: MEMBER_OPTIONS },
  { key: "feature", label: "Feature Engaged", options: FEATURE_OPTIONS },
  { key: "action", label: "Action", options: ACTION_OPTIONS },
];

export const AuditFilterContent = ({
  value,
  onApply,
  onCancel,
  onSave,
}: AuditFilterContentProps) => {
  const [draft, setDraft] = useState<AuditFilters>(value);

  const setField = (key: keyof AuditFilters, next?: string) =>
    setDraft((prev) => ({ ...prev, [key]: next }));

  return (
    <Container className="w-66 p-4">
      <Text variant="button" tone="primary">
        Filter
      </Text>
      <Container className="h-px bg-border my-3" />

      {SELECT_FIELDS.map((field) => (
        <Container key={field.key}>
          <FilterLabel
            label={field.label}
            onClear={() => setField(field.key)}
          />
          <Container className="mb-4">
            <Select
              variant2
              options={field.options}
              value={draft[field.key]}
              onChange={(next) => setField(field.key, next)}
              placeholder="Select"
            />
          </Container>
        </Container>
      ))}

      <FilterLabel
        label="Date"
        onClear={() =>
          setDraft((prev) => ({
            ...prev,
            dateFrom: undefined,
            dateTo: undefined,
          }))
        }
      />
      <Container className="flex items-center gap-2 mb-4">
        <DateField
          placeholder="From"
          value={draft.dateFrom}
          onChange={(next) => setField("dateFrom", next)}
        />
        <DateField
          placeholder="To"
          value={draft.dateTo}
          onChange={(next) => setField("dateTo", next)}
        />
      </Container>

      <Container className="h-px bg-border mb-4" />

      <Container className="flex items-center gap-2">
        <Button variant="neutral" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          variant="primary"
          className="flex-1"
          onClick={() => {
            onApply(draft);
            onSave();
          }}
        >
          Save
        </Button>
      </Container>
    </Container>
  );
};
