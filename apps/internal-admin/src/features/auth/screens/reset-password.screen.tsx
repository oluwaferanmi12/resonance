"use client";

import { Button, Container, Input, Text } from "@resonance/ui";
import { TickIcon } from "@resonance/ui/icons";
import { PasswordRequirement } from "../components/pword-requirement";
import { useResetPasswordScreen } from "../hooks/useAuth";

export const ResetPasswordScreen = () => {
  const {
    newPassword,
    passwordError,
    isPending,
    requirements,
    handlePasswordChange,
    handleResetPassword,
  } = useResetPasswordScreen();

  return (
    <Container>
      <Container className="mb-7">
        <Text tone="primary" variant="h4">
          Reset your account password
        </Text>
      </Container>
      <Container as="form" onSubmit={handleResetPassword}>
        <Container className="mb-3">
          <Input
            placeholder="Enter your new password"
            label="New Password"
            type="password"
            value={newPassword}
            onChange={handlePasswordChange}
            error={passwordError}
          />
        </Container>
        <Container className="mb-7 flex items-center gap-2 flex-wrap">
          {requirements.map((req) => (
            <PasswordRequirement
              key={req.label}
              passed={req.passed}
              requirement={req.label}
            />
          ))}
        </Container>
        <Button
          type="submit"
          className="w-full"
          variant="primary"
          rightIcon={<TickIcon size={20} />}
          disabled={isPending}
          loading={isPending}
        >
          Save Password
        </Button>
      </Container>
    </Container>
  );
};
