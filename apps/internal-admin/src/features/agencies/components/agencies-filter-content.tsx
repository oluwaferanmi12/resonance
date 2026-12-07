"use client";

import { DateField } from "@/components/generics/date-field";
import { Button, Container, Select, Text } from "@resonance/ui";
import { useState } from "react";
import { AgencyFilters } from "../types/agency.type";

interface AgenciesFilterContentProps {
  value: AgencyFilters;
  onApply: (filters: AgencyFilters) => void;
  onCancel: () => void;
  onSave: () => void;
}

const fields: {
  key: "location" | "plan" | "status";
  label: string;
  options: { label: string; value: string }[];
}[] = [
  {
    key: "location",
    label: "Location",
    options: [
      { label: "England", value: "England" },
      { label: "Scotland", value: "Scotland" },
      { label: "Wales", value: "Wales" },
      { label: "Northern Ireland", value: "Northern Ireland" },
    ],
  },
  {
    key: "plan",
    label: "Plan",
    options: [
      { label: "Starters", value: "Starters" },
      { label: "Growth", value: "Growth" },
      { label: "Business", value: "Business" },
    ],
  },
  {
    key: "status",
    label: "Status",
    options: [
      { label: "Active", value: "Active" },
      { label: "Suspended", value: "Suspended" },
    ],
  },
];

export const AgenciesFilterContent = ({
  value,
  onApply,
  onCancel,
  onSave,
}: AgenciesFilterContentProps) => {
  const [draft, setDraft] = useState<AgencyFilters>(value);

  const setField = (key: keyof AgencyFilters, next?: string) =>
    setDraft((prev) => ({ ...prev, [key]: next }));

  return (
    <Container className="w-66 p-4">
      <Text variant="button" tone="primary">
        Filter
      </Text>
      <Container className="h-px bg-border my-3" />

      {fields.map((field) => (
        <Container key={field.key}>
          <Container className="flex items-center justify-between mb-2">
            <Text variant="bodyXSmall" tone="primary">
              {field.label}
            </Text>
            <Container
              as="button"
              type="button"
              onClick={() => setField(field.key, undefined)}
            >
              <Text variant="bodyXSmall" tone="danger">
                Clear
              </Text>
            </Container>
          </Container>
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

      <Container className="flex items-center justify-between mb-2">
        <Text variant="bodyXSmall" tone="primary">
          Date Joined
        </Text>
        <Container
          as="button"
          type="button"
          onClick={() =>
            setDraft((prev) => ({
              ...prev,
              dateFrom: undefined,
              dateTo: undefined,
            }))
          }
        >
          <Text variant="bodyXSmall" tone="danger">
            Clear
          </Text>
        </Container>
      </Container>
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
