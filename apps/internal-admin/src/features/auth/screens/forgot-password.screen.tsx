"use client";

import { Button, Container, Input, Text } from "@resonance/ui";
import { NextIcon } from "@resonance/ui/icons";
import { useForgotPasswordScreen } from "../hooks/useAuth";

export const ForgotPasswordScreen = () => {
  const { email, emailError, handleEmailChange, handleForgotPassword, isPending } =
    useForgotPasswordScreen();

  return (
    <Container>
      <Container className="mb-7">
        <Text tone="primary" variant="h4">
          Recover your account
        </Text>
        <Text tone="secondary" variant="bodySmall" className="mt-2">
          Enter your email address. We will send you a password reset link.
        </Text>
      </Container>
      <Container as="form" onSubmit={handleForgotPassword}>
        <Container className="mb-7">
          <Input
            placeholder="example@mail.com"
            label="Email Address"
            type="email"
            value={email}
            onChange={handleEmailChange}
            error={emailError}
          />
        </Container>
        <Button
          type="submit"
          className="w-full"
          variant="primary"
          rightIcon={<NextIcon />}
          disabled={isPending}
          loading={isPending}
        >
          Confirm Email
        </Button>
      </Container>
    </Container>
  );
};
