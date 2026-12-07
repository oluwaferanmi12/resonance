import { Button, Container, Tag, Text } from "@resonance/ui";
import { CheckIcon } from "@resonance/ui/icons";
import { PlanOption } from "../types/billing.type";
import { formatPounds, PLAN_TAG_VARIANT } from "../utils/billing-placeholder";

interface PlanOptionCardProps {
  option: PlanOption;
  isCurrent?: boolean;
  onChoose: () => void;
}

export const PlanOptionCard = ({
  option,
  isCurrent,
  onChoose,
}: PlanOptionCardProps) => {
  return (
    <Container className="bg-surface border border-border rounded-2xl p-4 flex gap-4">
      <Container className="flex-1 flex flex-col justify-between gap-6">
        <Container className="flex flex-col gap-3">
          <Container>
            <Tag label={option.plan} variant={PLAN_TAG_VARIANT[option.plan]} />
          </Container>
          <Container className="flex items-baseline gap-1">
            <Text variant="h3" tone="primary">
              {formatPounds(option.amount, 0)}
            </Text>
            <Text variant="bodyXSmall" tone="primary">
              /{option.occurrence}
            </Text>
          </Container>
        </Container>
        <Container>
          {isCurrent ? (
            <Tag label="Active" variant="success" />
          ) : (
            <Button size="small" variant="neutral" onClick={onChoose}>
              Choose this plan
            </Button>
          )}
        </Container>
      </Container>

      <Container className="flex-1 flex flex-col gap-2">
        {option.features.map((feature) => (
          <Container key={feature} className="flex items-start gap-2">
            <CheckIcon size={14} className="text-secondary shrink-0 mt-0.5" />
            <Text variant="bodyXSmall" tone="primary">
              {feature}
            </Text>
          </Container>
        ))}
        <Container className="flex items-center gap-2">
          {/* Space for a gift icon once one is in the library. */}
          <Container className="w-3.5 shrink-0" />
          <Text
            variant="bodyXSmall"
            className="text-brand-secondary-text-icons"
          >
            {option.free_trial}
          </Text>
        </Container>
      </Container>
    </Container>
  );
};
