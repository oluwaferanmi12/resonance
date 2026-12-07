"use client";

import { Button, Container, Text } from "@resonance/ui";
import { NextIcon, SuccessIcon } from "@resonance/ui/icons";
import { useRouter } from "next/navigation";
import { Confetti } from "../components/confetti";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";

export const ResetSuccessScreen = () => {
  const router = useRouter();

  return (
    <AuthWrapper>
      <Container className="relative flex items-center justify-center flex-col overflow-hidden">
        <Confetti />

        <SuccessIcon size={110} className="text-success-text-icons" />

        <Container className="mt-8 text-center">
          <Text variant="h3" tone="primary">
            Password reset successfully!
          </Text>
          <Text
            variant="bodySmall"
            tone="secondary"
            className="mt-2 mx-auto w-4/5 text-center"
          >
            Your account has been setup with your new password, proceed to login
          </Text>
        </Container>

        <Container className="w-full mt-6">
          <Button
            rightIcon={<NextIcon />}
            variant="primary"
            className="w-full"
            onClick={() => router.push("/login")}
          >
            Log In
          </Button>
        </Container>
      </Container>
    </AuthWrapper>
  );
};
