import { Container, Tag, Text } from "@resonance/ui";
import {
  PLAN_TAG_VARIANT,
  SUBSCRIPTION_TAG_VARIANT,
} from "../../table/agencies.table";
import { AgencyPlan, AgencySubscription } from "../../types/agency.type";

interface AgencyPlanCardProps {
  plan: AgencyPlan;
  subscription: AgencySubscription;
  price: string;
  nextPayment: string;
}

export const AgencyPlanCard = ({
  plan,
  subscription,
  price,
  nextPayment,
}: AgencyPlanCardProps) => {
  return (
    <Container className="bg-background rounded-2xl px-3.5 py-3 flex flex-col justify-center gap-2">
      <Container className="flex items-center gap-2">
        <Tag label={plan} variant={PLAN_TAG_VARIANT[plan]} />
        <Tag
          label={subscription}
          variant={SUBSCRIPTION_TAG_VARIANT[subscription]}
        />
      </Container>
      <Container className="flex items-center justify-between gap-2">
        <Text variant="h4" tone="primary">
          {price}
        </Text>
        <Text variant="bodyXSmall" tone="primary">
          Next Payment: {nextPayment}
        </Text>
      </Container>
    </Container>
  );
};
