"use client";

import { Button, Container, SideDrawer, Text } from "@resonance/ui";
import { CheckIcon, CloseIcon } from "@resonance/ui/icons";
import { FormEvent, ReactNode } from "react";

interface SettingsDrawerProps {
  isOpen: boolean;
  title: string;
  heading?: string;
  onClose: () => void;
  onSubmit: (e?: FormEvent) => void;
  children: ReactNode;
}

// Shared shell for the settings drawers (change password / email, edit
// account) — same header and footer as the other drawers in the portal.
export const SettingsDrawer = ({
  isOpen,
  title,
  heading,
  onClose,
  onSubmit,
  children,
}: SettingsDrawerProps) => {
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
          {title}
        </Text>
      </Container>

      <Container
        as="form"
        noValidate
        onSubmit={onSubmit}
        className="flex-1 flex flex-col overflow-hidden"
      >
        <Container className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-4">
          {heading && (
            <Container>
              <Text variant="h5" tone="primary">
                {heading}
              </Text>
              <Text variant="bodyXSmall" tone="secondary" className="mt-1">
                After a successful change you will be logged out to complete
                the action. Log in to continue.
              </Text>
            </Container>
          )}
          {children}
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
            type="submit"
            className="flex-1"
            variant="primary"
            rightIcon={<CheckIcon size={16} className="text-inverted" />}
          >
            Save
          </Button>
        </Container>
      </Container>
    </SideDrawer>
  );
};
