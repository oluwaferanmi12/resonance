"use client";

import { TableStatus } from "@/components/generics/table/table-status";
import { InfoBlock } from "@/features/cleaning-site/components/drawer/info-block";
import { Button, Container, SideDrawer, Text } from "@resonance/ui";
import { CloseIcon } from "@resonance/ui/icons";
import { BillingHistoryItem, BillingStatus } from "../../types/billing.type";
import { formatPounds } from "../../utils/billing-placeholder";
import { PlanTags } from "../plan-tags";

interface BillingDetailsDrawerProps {
  item: BillingHistoryItem | null;
  onClose: () => void;
}

// Banner colours follow the payment status, as in the design.
const BANNER_CLASSES: Record<BillingStatus, { bg: string; circle: string }> = {
  Completed: { bg: "bg-success-bg-light", circle: "bg-success-bg-bold" },
  Failed: { bg: "bg-danger-bg-light", circle: "bg-danger-bg-bold" },
  Pending: { bg: "bg-warning-bg-light", circle: "bg-warning-bg-bold" },
};

// Same layout as the View Site drawer on Cleaning Sites.
export const BillingDetailsDrawer = ({
  item,
  onClose,
}: BillingDetailsDrawerProps) => {
  const banner = item ? BANNER_CLASSES[item.status] : null;

  return (
    <SideDrawer isOpen={!!item} onClose={onClose} width={460}>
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
          Billing Details
        </Text>
      </Container>

      {item && banner && (
        <Container className="flex-1 flex flex-col overflow-hidden">
          <Container className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
            <Container
              className={`${banner.bg} rounded-2xl px-4 py-6 flex flex-col items-center gap-2 text-center`}
            >
              {/* Space for the bill icon once one is in the library. */}
              <Container className={`w-14 h-14 rounded-full ${banner.circle}`} />
              <Text variant="h5" tone="primary">
                {item.invoice}
              </Text>
              <TableStatus status={item.status} />
            </Container>

            <Text variant="bodySmall" tone="primary">
              Information
            </Text>

            <InfoBlock label="Invoice">
              <Text variant="bodySmall" tone="primary">
                {item.invoice}
              </Text>
            </InfoBlock>

            <InfoBlock label="Plan">
              <PlanTags
                plan={item.plan}
                isTrial={item.is_trial}
                trialLabel="Free Trial"
              />
            </InfoBlock>

            <InfoBlock label="Amount">
              <Text variant="bodySmall" tone="primary">
                {formatPounds(item.amount)}
              </Text>
            </InfoBlock>

            <InfoBlock label="Date Created">
              <Text variant="bodySmall" tone="primary">
                {item.date} • {item.time}
              </Text>
            </InfoBlock>

            <InfoBlock label="Description">
              <Text variant="bodySmall" tone="primary">
                {item.description}
              </Text>
            </InfoBlock>

            {item.reason && (
              <InfoBlock label="Reason">
                <Text variant="bodySmall" tone="primary">
                  {item.reason}
                </Text>
              </InfoBlock>
            )}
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
