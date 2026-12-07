"use client";

import { PlanOptionCard } from "@/features/settings/components/plan-option-card";
import { Container } from "@resonance/ui";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useChoosePlanScreen } from "../hooks/useRegistration";

// Same plan cards as the Settings "Choose a Plan" drawer.
export const ChoosePlanScreen = () => {
  const { plans, handleChoosePlan } = useChoosePlanScreen();

  return (
    <AuthWrapper step={3} authLabel="Choose a plan for your operations">
      <Container className="flex flex-col gap-4">
        {plans.map((option) => (
          <PlanOptionCard
            key={option.plan}
            option={option}
            onChoose={() => handleChoosePlan(option.plan)}
          />
        ))}
      </Container>
    </AuthWrapper>
  );
};
