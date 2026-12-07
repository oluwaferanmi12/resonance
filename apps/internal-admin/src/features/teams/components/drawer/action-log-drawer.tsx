"use client";

import { InfoBlock } from "@/components/generics/info-block";
import { TableStatus } from "@/components/generics/table/table-status";
import { Button, Container, SideDrawer, Text } from "@resonance/ui";
import { CloseIcon, TeamsIcon } from "@resonance/ui/icons";
import { AuditLogEntry } from "../../types/audit.type";

interface ActionLogDrawerProps {
  entry: AuditLogEntry | null;
  onClose: () => void;
}

// Same layout as admin-portal's ViewSiteDrawer.
export const ActionLogDrawer = ({ entry, onClose }: ActionLogDrawerProps) => {
  return (
    <SideDrawer isOpen={!!entry} onClose={onClose} width={460}>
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
          Action Log
        </Text>
      </Container>

      {entry && (
        <Container className="flex-1 flex flex-col overflow-hidden">
          <Container className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
            <Container className="bg-brand-secondary-bg-light rounded-2xl px-4 py-6 flex flex-col items-center gap-2 text-center">
              <Container className="w-14 h-14 rounded-full bg-brand-bg-bold flex items-center justify-center">
                <TeamsIcon size={24} className="text-inverted" />
              </Container>
              <Text variant="h5" tone="primary">
                {entry.member_name}
              </Text>
              <Text variant="bodySmall" tone="secondary">
                {entry.member_email}
              </Text>
              <TableStatus status={entry.member_status} />
            </Container>

            <Text variant="bodySmall" tone="primary">
              Action Information
            </Text>

            <InfoBlock label="Feature Engaged">
              <Text variant="bodySmall" tone="primary">
                {entry.feature}
              </Text>
            </InfoBlock>

            <InfoBlock label="Action Taken">
              <Text variant="bodySmall" tone="primary">
                {entry.action}
              </Text>
            </InfoBlock>

            <InfoBlock label="Target Entity">
              <Text variant="bodySmall" tone="primary">
                {entry.target_entity}
              </Text>
            </InfoBlock>

            <InfoBlock label="Date">
              <Text variant="bodySmall" tone="primary">
                {entry.date} • {entry.time}
              </Text>
            </InfoBlock>
          </Container>

          <Container className="border-t border-border px-4 py-4">
            <Button
              type="button"
              className="w-full"
              variant="neutral"
              onClick={onClose}
            >
              OK
            </Button>
          </Container>
        </Container>
      )}
    </SideDrawer>
  );
};
