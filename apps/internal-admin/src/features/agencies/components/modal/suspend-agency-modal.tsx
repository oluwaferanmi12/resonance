"use client";

import { Button, Container, Modal, Select, Text, Textarea } from "@resonance/ui";
import { DangerIcon } from "@resonance/ui/icons";
import { useState } from "react";
import { suspendAgencySchema } from "../../types/agency.schema";

interface SuspendAgencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuspend: (data: { reason: string; description: string }) => void;
}

type SuspendErrors = { reason?: string; description?: string };

// NOTE: placeholder reasons — the real list needs confirming once the API
// has agency endpoints.
const suspendReasons = [
  { label: "Unpaid subscription", value: "unpaid_subscription" },
  { label: "Policy violation", value: "policy_violation" },
  { label: "Client complaints", value: "client_complaints" },
  { label: "Other", value: "other" },
];

export const SuspendAgencyModal = ({
  isOpen,
  onClose,
  onSuspend,
}: SuspendAgencyModalProps) => {
  const [reason, setReason] = useState<string | undefined>(undefined);
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<SuspendErrors>({});

  const reset = () => {
    setReason(undefined);
    setDescription("");
    setErrors({});
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSuspend = () => {
    const result = suspendAgencySchema.safeParse({
      reason: reason ?? "",
      description,
    });

    if (!result.success) {
      const fieldErrors: SuspendErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof SuspendErrors;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    onSuspend(result.data);
    reset();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} width={379}>
      <Container className="bg-danger-bg-light rounded-xl h-28 flex items-center justify-center">
        <DangerIcon size={58} className="text-danger-text-icons" />
      </Container>

      <Container className="px-4 pt-4">
        <Text variant="h5" tone="primary">
          Suspend this agency?
        </Text>
        <Text variant="bodySmall" tone="secondary" className="mt-2">
          All activities of this agency will be suspended as their account
          will be on hold.
        </Text>

        <Container className="mt-6">
          <Select
            label="Reason"
            required
            variant2
            placeholder="Select reason"
            options={suspendReasons}
            value={reason}
            onChange={(value) => {
              setReason(value);
              setErrors((prev) => ({ ...prev, reason: undefined }));
            }}
            error={errors.reason}
          />
        </Container>

        <Container className="mt-4">
          <Textarea
            label="Description"
            required
            placeholder="Enter a description"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setErrors((prev) => ({ ...prev, description: undefined }));
            }}
            error={errors.description}
            variant2
          />
        </Container>
      </Container>

      <Container className="border-t-[0.5px] border-border mt-6 pt-4 px-2 pb-2 flex gap-2.5">
        <Button className="w-full" variant="neutral" onClick={handleClose}>
          Cancel
        </Button>
        <Button className="w-full" variant="danger" onClick={handleSuspend}>
          Ok, suspend
        </Button>
      </Container>
    </Modal>
  );
};
