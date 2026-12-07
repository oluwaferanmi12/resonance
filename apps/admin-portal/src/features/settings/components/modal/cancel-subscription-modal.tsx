"use client";

import { Button, Container, Modal, Text } from "@resonance/ui";
import { DangerIcon } from "@resonance/ui/icons";

interface CancelSubscriptionModalProps {
  isOpen: boolean;
  accessUntil: string;
  onClose: () => void;
  onConfirm: () => void;
}

// Same layout as the cleaner archive/reject modals.
export const CancelSubscriptionModal = ({
  isOpen,
  accessUntil,
  onClose,
  onConfirm,
}: CancelSubscriptionModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} width={379}>
      <Container className="bg-danger-bg-light rounded-xl h-28 flex items-center justify-center">
        <DangerIcon size={58} className="text-danger-text-icons" />
      </Container>

      <Container className="px-4 pt-4">
        <Text variant="h5" tone="primary">
          Cancel your subscription?
        </Text>
        <Text variant="bodyXSmall" tone="secondary" className="mt-1">
          You&apos;ll keep access until {accessUntil} and you won&apos;t be
          charged after your trial ends.
        </Text>
      </Container>

      <Container className="border-t-[0.5px] border-border mt-6 pt-4 px-2 pb-2 flex gap-2.5">
        <Button className="w-full" variant="neutral" onClick={onClose}>
          Keep Subscription
        </Button>
        <Button className="w-full" variant="danger" onClick={onConfirm}>
          Ok, cancel
        </Button>
      </Container>
    </Modal>
  );
};
