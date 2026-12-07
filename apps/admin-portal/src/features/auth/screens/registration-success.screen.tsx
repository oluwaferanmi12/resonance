"use client";

import { Button, Container, Text } from "@resonance/ui";
import { NextIcon, SuccessIcon } from "@resonance/ui/icons";
import { Confetti } from "../components/confetti";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useRegistrationSuccessScreen } from "../hooks/useRegistration";

// Same layout as the reset-success screen.
export const RegistrationSuccessScreen = () => {
  const { trialDays, startDate, handleGoToDashboard } =
    useRegistrationSuccessScreen();

  return (
    <AuthWrapper>
      <Container className="relative flex items-center justify-center flex-col overflow-hidden">
        <Confetti />

        <SuccessIcon size={110} className="text-success-text-icons" />

        <Container className="mt-8 text-center">
          <Text variant="h3" tone="primary">
            Start your {trialDays} day free trial
          </Text>
          <Text
            variant="bodySmall"
            tone="secondary"
            className="mt-2 mx-auto w-4/5 text-center"
          >
            You won&apos;t be charged today. Your subscription starts
            automatically on{" "}
            <Text as="span" variant="bodySmall" tone="primary">
              {startDate}
            </Text>{" "}
            unless you cancel before then.
          </Text>
        </Container>

        <Container className="w-full mt-6">
          <Button
            rightIcon={<NextIcon />}
            variant="primary"
            className="w-full"
            onClick={handleGoToDashboard}
          >
            Go to dashboard
          </Button>
        </Container>
      </Container>
    </AuthWrapper>
  );
};
