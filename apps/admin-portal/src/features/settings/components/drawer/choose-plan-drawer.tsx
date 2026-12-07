"use client";

import { Button, Container, SideDrawer, Text } from "@resonance/ui";
import { CloseIcon } from "@resonance/ui/icons";
import { BillingPlan } from "../../types/billing.type";
import { PLAN_OPTIONS } from "../../utils/billing-placeholder";
import { PlanOptionCard } from "../plan-option-card";

interface ChoosePlanDrawerProps {
  isOpen: boolean;
  currentPlan: BillingPlan;
  onClose: () => void;
  onChoose: (plan: BillingPlan) => void;
}

export const ChoosePlanDrawer = ({
  isOpen,
  currentPlan,
  onClose,
  onChoose,
}: ChoosePlanDrawerProps) => {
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
          Choose a Plan
        </Text>
      </Container>

      <Container className="flex-1 flex flex-col overflow-hidden">
        <Container className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
          {PLAN_OPTIONS.map((option) => (
            <PlanOptionCard
              key={option.plan}
              option={option}
              isCurrent={option.plan === currentPlan}
              onChoose={() => onChoose(option.plan)}
            />
          ))}
        </Container>

        <Container className="border-t border-border px-4 py-4">
          <Button
            type="button"
            className="w-full"
            variant="neutral"
            onClick={onClose}
          >
            Cancel
          </Button>
        </Container>
      </Container>
    </SideDrawer>
  );
};
