"use client";

import { Button, Container, Input } from "@resonance/ui";
import { TickIcon } from "@resonance/ui/icons";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { PasswordRequirement } from "../components/pword-requirement";
import { RegisterPrompt } from "../components/auth-link-prompt";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { PASSWORD_REQUIREMENTS } from "../utils/password-requirements";

// UI only until the agency reset-password endpoint is confirmed; the pills
// already check the password as it's typed.
export const ResetPasswordScreen = () => {
  const router = useRouter();
  const [password, setPassword] = useState("");

  const requirements = PASSWORD_REQUIREMENTS.map((rule) => ({
    label: rule.label,
    passed: rule.regex.test(password),
  }));
  const allRequirementsMet = requirements.every((rule) => rule.passed);

  return (
    <AuthWrapper authLabel="Reset your account password">
      <Container
        as="form"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          if (allRequirementsMet) router.push("/reset-success");
        }}
      >
        <Container className="mb-4">
          <Input
            placeholder="Enter your new password"
            label="New Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Container>
        <Container className="mb-6 flex items-center gap-2 flex-wrap">
          {requirements.map((rule) => (
            <PasswordRequirement
              key={rule.label}
              requirement={rule.label}
              passed={rule.passed}
            />
          ))}
        </Container>
        <Container className="mt-8">
          <Button
            type="submit"
            className="w-full"
            variant="primary"
            rightIcon={<TickIcon size={20} />}
            disabled={!allRequirementsMet}
          >
            Save Password
          </Button>
        </Container>
      </Container>
      <RegisterPrompt />
    </AuthWrapper>
  );
};
