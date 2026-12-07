"use client";

import { DateField } from "@/components/generics/date-field";
import { Button, Container, Select, Text } from "@resonance/ui";
import { useState } from "react";
import { TransactionFilters } from "../types/transaction.type";

interface RevenueFilterContentProps {
  value: TransactionFilters;
  agencyOptions: { label: string; value: string }[];
  onApply: (filters: TransactionFilters) => void;
  onCancel: () => void;
  onSave: () => void;
}

const PLAN_OPTIONS = [
  { label: "Starter", value: "Starter" },
  { label: "Growth", value: "Growth" },
  { label: "Business", value: "Business" },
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

export const RevenueFilterContent = ({
  value,
  agencyOptions,
  onApply,
  onCancel,
  onSave,
}: RevenueFilterContentProps) => {
  const [draft, setDraft] = useState<TransactionFilters>(value);

  const setField = (key: keyof TransactionFilters, next?: string) =>
    setDraft((prev) => ({ ...prev, [key]: next }));

  return (
    <Container className="w-66 p-4">
      <Text variant="button" tone="primary">
        Filter
      </Text>
      <Container className="h-px bg-border my-3" />

      <FilterLabel label="Agency" onClear={() => setField("agency")} />
      <Container className="mb-4">
        <Select
          variant2
          options={agencyOptions}
          value={draft.agency}
          onChange={(next) => setField("agency", next)}
          placeholder="Select"
        />
      </Container>

      <FilterLabel label="Plan" onClear={() => setField("plan")} />
      <Container className="mb-4">
        <Select
          variant2
          options={PLAN_OPTIONS}
          value={draft.plan}
          onChange={(next) => setField("plan", next)}
          placeholder="Select"
        />
      </Container>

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
