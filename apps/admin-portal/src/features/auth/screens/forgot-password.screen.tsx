"use client";

import { Button, Container, Input } from "@resonance/ui";
import { NextIcon } from "@resonance/ui/icons";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { RegisterPrompt } from "../components/auth-link-prompt";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";

// UI only until the agency forgot-password endpoint is confirmed.
export const ForgotPasswordScreen = () => {
  const router = useRouter();

  return (
    <AuthWrapper
      authLabel="Recover your account"
      subAuthLabel="Enter your email address. We will send you a password reset link."
    >
      <Container
        as="form"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          router.push("/reset-password");
        }}
      >
        <Container className="mb-4">
          <Input
            placeholder="example@mail.com"
            label="Email Address"
            type="email"
          />
        </Container>
        <Container className="mt-8">
          <Button
            type="submit"
            className="w-full"
            variant="primary"
            rightIcon={<NextIcon />}
          >
            Confirm Email
          </Button>
        </Container>
      </Container>
      <RegisterPrompt />
    </AuthWrapper>
  );
};
