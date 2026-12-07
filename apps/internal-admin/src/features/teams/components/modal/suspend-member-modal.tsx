"use client";

import { Button, Container, Modal, Text } from "@resonance/ui";
import { DangerIcon } from "@resonance/ui/icons";

interface SuspendMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuspend: () => void;
}

export const SuspendMemberModal = ({
  isOpen,
  onClose,
  onSuspend,
}: SuspendMemberModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} width={379}>
      <Container className="bg-danger-bg-light rounded-xl h-28 flex items-center justify-center">
        <DangerIcon size={58} className="text-danger-text-icons" />
      </Container>

      <Container className="px-4 pt-4">
        <Text variant="h5" tone="primary">
          Suspend this team member?
        </Text>
        <Text variant="bodySmall" tone="secondary" className="mt-2">
          They won&apos;t be able to sign in to the internal admin portal until
          they are activated again.
        </Text>
      </Container>

      <Container className="border-t-[0.5px] border-border mt-3 pt-4 px-2 pb-2 flex gap-2.5">
        <Button className="w-full" variant="neutral" onClick={onClose}>
          Cancel
        </Button>
        <Button className="w-full" variant="danger" onClick={onSuspend}>
          Ok, suspend
        </Button>
      </Container>
    </Modal>
  );
};
