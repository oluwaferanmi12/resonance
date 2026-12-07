"use client";

import { Container, Text } from "@resonance/ui";
import { useRouter } from "next/navigation";

interface AuthLinkPromptProps {
  prompt: string;
  linkLabel: string;
  href: string;
}

// "Don't have an account? Register" / "Already have an account? Log In" —
// same as the staff-portal auth screens.
export const AuthLinkPrompt = ({
  prompt,
  linkLabel,
  href,
}: AuthLinkPromptProps) => {
  const router = useRouter();

  return (
    <Container className="mt-6">
      <Text className="text-center text-primary" variant="bodySmall">
        {prompt}
        {"  "}
        <Container as="button" type="button" onClick={() => router.push(href)}>
          <Text variant="button" className="text-brand-tertiary-text-icons">
            {linkLabel}
          </Text>
        </Container>
      </Text>
    </Container>
  );
};

export const RegisterPrompt = () => (
  <AuthLinkPrompt
    prompt="Don't have an account?"
    linkLabel="Register"
    href="/register"
  />
);
