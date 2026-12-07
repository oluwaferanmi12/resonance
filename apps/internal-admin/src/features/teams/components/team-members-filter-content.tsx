"use client";

import { DateField } from "@/components/generics/date-field";
import { Button, Container, Select, Text } from "@resonance/ui";
import { useState } from "react";
import { TeamMemberFilters } from "../types/team-member.type";

interface TeamMembersFilterContentProps {
  value: TeamMemberFilters;
  onApply: (filters: TeamMemberFilters) => void;
  onCancel: () => void;
  onSave: () => void;
}

const STATUS_OPTIONS = [
  { label: "Active", value: "Active" },
  { label: "Suspended", value: "Suspended" },
];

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

export const TeamMembersFilterContent = ({
  value,
  onApply,
  onCancel,
  onSave,
}: TeamMembersFilterContentProps) => {
  const [draft, setDraft] = useState<TeamMemberFilters>(value);

  const setField = (key: keyof TeamMemberFilters, next?: string) =>
    setDraft((prev) => ({ ...prev, [key]: next }));

  return (
    <Container className="w-66 p-4">
      <Text variant="button" tone="primary">
        Filter
      </Text>
      <Container className="h-px bg-border my-3" />

      <FilterLabel
        label="Date Registered"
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

      <FilterLabel label="Status" onClear={() => setField("status")} />
      <Container className="mb-4">
        <Select
          variant2
          options={STATUS_OPTIONS}
          value={draft.status}
          onChange={(next) => setField("status", next)}
          placeholder="Select"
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
