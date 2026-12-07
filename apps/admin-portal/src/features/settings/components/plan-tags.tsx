import { Container, Tag } from "@resonance/ui";
import { BillingPlan } from "../types/billing.type";
import { PLAN_TAG_VARIANT } from "../utils/billing-placeholder";

interface PlanTagsProps {
  plan: BillingPlan;
  isTrial?: boolean;
  trialLabel?: string;
}

export const PlanTags = ({ plan, isTrial, trialLabel = "Trial" }: PlanTagsProps) => (
  <Container className="flex items-center gap-1.5">
    <Tag label={plan} variant={PLAN_TAG_VARIANT[plan]} />
    {isTrial && <Tag label={trialLabel} variant="gray" />}
  </Container>
);
