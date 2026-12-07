"use client";

import { Button, Container, Modal, Text } from "@resonance/ui";
import { DangerIcon } from "@resonance/ui/icons";

interface SuspendPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuspend: () => void;
  isPending?: boolean;
}

export const SuspendPlanModal = ({
  isOpen,
  onClose,
  onSuspend,
  isPending,
}: SuspendPlanModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} width={379}>
      <Container className="bg-danger-bg-light rounded-xl h-28 flex items-center justify-center">
        <DangerIcon size={58} className="text-danger-text-icons" />
      </Container>

      <Container className="px-4 pt-4">
        <Text variant="h5" tone="primary">
          Suspend this subscription?
        </Text>
        <Text variant="bodySmall" tone="secondary" className="mt-2">
          Agencies won&apos;t be able to choose this subscription during
          onboarding or change to this plan from other plans.
        </Text>
      </Container>

      <Container className="border-t-[0.5px] border-border mt-3 pt-4 px-2 pb-2 flex gap-2.5">
        <Button className="w-full" variant="neutral" onClick={onClose}>
          Cancel
        </Button>
        <Button
          className="w-full"
          variant="danger"
          onClick={onSuspend}
          disabled={isPending}
          loading={isPending}
        >
          Ok, suspend
        </Button>
      </Container>
    </Modal>
  );
};
