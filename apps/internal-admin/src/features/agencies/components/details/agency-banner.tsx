"use client";

import { Button, Container, Text } from "@resonance/ui";
import { CheckIcon, CloseIcon } from "@resonance/ui/icons";

interface AgencyBannerProps {
  name: string;
  agencyIdLabel: string;
  isSuspended: boolean;
  onSuspend: () => void;
  onReactivate: () => void;
}

export const AgencyBanner = ({
  name,
  agencyIdLabel,
  isSuspended,
  onSuspend,
  onReactivate,
}: AgencyBannerProps) => {
  return (
    <Container className="bg-brand-secondary-bg-light w-full py-4 px-5 rounded-xl flex items-center justify-between">
      <Container className="flex items-center gap-4">
        {/* Agency logo goes here once the API returns one; the initial
            stands in for it until then. */}
        <Container className="size-14 shrink-0 rounded-lg bg-surface flex items-center justify-center">
          <Text variant="h3" className="text-brand-secondary-text-icons">
            {name.charAt(0)}
          </Text>
        </Container>
        <Container>
          <Text tone="primary" variant="h5">
            {name}
          </Text>
          <Text tone="secondary" variant="bodySmall">
            {agencyIdLabel}
          </Text>
        </Container>
      </Container>
      {isSuspended ? (
        <Button
          variant="green"
          rightIcon={<CheckIcon className="text-inverted" size={20} />}
          onClick={onReactivate}
        >
          Reactivate
        </Button>
      ) : (
        <Button
          variant="danger"
          rightIcon={<CloseIcon className="text-inverted" size={20} />}
          onClick={onSuspend}
        >
          Suspend
        </Button>
      )}
    </Container>
  );
};
