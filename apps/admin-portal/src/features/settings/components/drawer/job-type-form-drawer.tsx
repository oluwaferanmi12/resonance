"use client";

import {
  Button,
  Container,
  Input,
  Select,
  SideDrawer,
  Text,
} from "@resonance/ui";
import { CheckIcon, CloseIcon } from "@resonance/ui/icons";
import { useJobTypeForm } from "../../hooks/useJobTypeForm";
import { JobTypeFormValues, JobTypeItem } from "../../types/job-type.type";
import { JOB_TYPE_ICONS } from "../../utils/job-types-placeholder";
import { JobTypeChecklistRow } from "../job-type-checklist-row";

interface JobTypeFormDrawerProps {
  isOpen: boolean;
  // The job type being edited, or null when adding a new one.
  jobType: JobTypeItem | null;
  onClose: () => void;
  onSave: (values: JobTypeFormValues) => void;
}

const STATUS_OPTIONS = [
  { label: "Active", value: "active" },
  { label: "Suspended", value: "suspended" },
];

const FieldLabel = ({ label }: { label: string }) => (
  <Container as="label" className="flex items-center gap-0.5 mb-3">
    <Text variant="bodySmall" className="text-primary">
      {label}
    </Text>
    <Text variant="bodySmall" className="text-danger-text-icons">
      *
    </Text>
  </Container>
);

export const JobTypeFormDrawer = ({
  isOpen,
  jobType,
  onClose,
  onSave,
}: JobTypeFormDrawerProps) => {
  const {
    formData,
    checklistInput,
    canAddChecklist,
    canSave,
    handleNameChange,
    handleStatusChange,
    handleIconSelect,
    handleChecklistInputChange,
    handleChecklistKeyDown,
    addChecklistItem,
    toggleChecklistItem,
    removeChecklistItem,
    handleSubmit,
  } = useJobTypeForm(isOpen, jobType, onSave);

  const isEditing = !!jobType;

  return (
    <SideDrawer isOpen={isOpen} onClose={onClose} width={460}>
      <Container className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <Container
          as="button"
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg bg-muted flex items-center justify-center"
        >
          <CloseIcon size={20} className="text-primary" />
        </Container>
        <Text variant="h5" tone="primary">
          {isEditing ? "Edit Job Type" : "Add Job Type"}
        </Text>
      </Container>

      <Container className="flex-1 flex flex-col overflow-hidden">
        <Container className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-6">
          <Input
            label="Job Type"
            required
            variant2
            placeholder="Enter job type name"
            value={formData.name}
            onChange={handleNameChange}
          />

          <Container className="pb-6 border-b border-border">
            <FieldLabel label="Icon" />
            <Container className="grid grid-cols-7 gap-2">
              {JOB_TYPE_ICONS.map((icon) => {
                const isSelected = formData.icon === icon;
                return (
                  <Container
                    key={icon}
                    as="button"
                    type="button"
                    onClick={() => handleIconSelect(icon)}
                    aria-pressed={isSelected}
                    className={`h-11 rounded-xl border flex items-center justify-center text-2xl transition-colors ${
                      isSelected
                        ? "bg-brand-tertiary-bg-light border-brand-tertiary-border"
                        : "border-transparent hover:bg-muted"
                    }`}
                  >
                    {icon}
                  </Container>
                );
              })}
            </Container>
          </Container>

          <Container>
            <FieldLabel label="Add Checklist" />
            <Container className="flex items-start gap-2">
              <Container className="flex-1">
                <Input
                  variant2
                  placeholder="Enter checklist"
                  value={checklistInput}
                  onChange={handleChecklistInputChange}
                  onKeyDown={handleChecklistKeyDown}
                />
              </Container>
              <Button
                type="button"
                variant="secondary"
                onClick={addChecklistItem}
                disabled={!canAddChecklist}
                aria-label="Add checklist item"
              >
                <CheckIcon size={18} className="text-inverted" />
              </Button>
            </Container>
          </Container>

          <Container className="flex flex-col gap-3">
            <Text variant="bodySmall" tone="secondary">
              Checklist(s)
            </Text>
            {formData.checklist.length === 0 ? (
              <Container className="flex flex-col items-center gap-2 py-6">
                {/* Space for an empty-state icon once one is in the library. */}
                <Container className="h-5" />
                <Text variant="bodyXSmall" tone="primary">
                  No checklist
                </Text>
              </Container>
            ) : (
              formData.checklist.map((item) => (
                <JobTypeChecklistRow
                  key={item.label}
                  label={item.label}
                  checked={item.enabled}
                  onToggle={() => toggleChecklistItem(item.label)}
                  onRemove={() => removeChecklistItem(item.label)}
                />
              ))
            )}
          </Container>

          {isEditing && (
            <Select
              label="Status"
              required
              variant2
              options={STATUS_OPTIONS}
              value={formData.is_active ? "active" : "suspended"}
              onChange={handleStatusChange}
            />
          )}
        </Container>

        <Container className="border-t border-border px-4 py-4 flex gap-2.5">
          <Button
            type="button"
            className="flex-1"
            variant="neutral"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="flex-1"
            variant="primary"
            onClick={handleSubmit}
            disabled={!canSave}
            rightIcon={<CheckIcon size={16} className="text-inverted" />}
          >
            {isEditing ? "Save" : "Save Job Type"}
          </Button>
        </Container>
      </Container>
    </SideDrawer>
  );
};
