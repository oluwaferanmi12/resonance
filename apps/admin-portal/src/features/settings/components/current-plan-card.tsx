import { Button, Container, Tag, Text } from "@resonance/ui";
import { CurrentSubscription } from "../types/billing.type";
import { formatPounds } from "../utils/billing-placeholder";
import { PlanTags } from "./plan-tags";

interface CurrentPlanCardProps {
  subscription: CurrentSubscription;
  onChangePlan?: () => void;
  onCancelSubscription?: () => void;
  onResumePlan?: () => void;
}

export const CurrentPlanCard = ({
  subscription,
  onChangePlan,
  onCancelSubscription,
  onResumePlan,
}: CurrentPlanCardProps) => {
  const isCancelled = subscription.is_cancelled;

  return (
    <Container className="w-full max-w-95 bg-background border border-border rounded-2xl p-4 flex flex-col gap-4">
      <Container className="flex items-center justify-between gap-3">
        <Container className="flex items-center gap-1.5">
          <PlanTags
            plan={subscription.plan}
            isTrial={subscription.is_trial && !isCancelled}
            trialLabel="Free Trial"
          />
          {isCancelled && <Tag label="Cancelled" variant="danger" />}
        </Container>
        {/* A cancelled plan has no next payment, so the design drops it. */}
        {!isCancelled && (
          <Text variant="bodyXSmall" tone="primary">
            Next Payment: {subscription.next_payment}
          </Text>
        )}
      </Container>

      <Container className="flex items-baseline gap-1">
        <Text variant="h3" tone="primary">
          {formatPounds(subscription.amount, 0)}
        </Text>
        <Text variant="bodyXSmall" tone="primary">
          /{subscription.occurrence}
        </Text>
      </Container>

      <Container className="flex items-center gap-2">
        {isCancelled ? (
          <>
            <Button size="small" variant="primary" onClick={onResumePlan}>
              Resume Plan
            </Button>
            <Button size="small" variant="neutral" onClick={onChangePlan}>
              Change Plan
            </Button>
          </>
        ) : (
          <>
            <Button size="small" variant="primary" onClick={onChangePlan}>
              Change Plan
            </Button>
            <Button
              size="small"
              variant="neutral"
              onClick={onCancelSubscription}
            >
              Cancel Subscription
            </Button>
          </>
        )}
      </Container>
    </Container>
  );
};
