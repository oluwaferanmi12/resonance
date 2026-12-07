"use client";
import { Button, Container, Input, Text } from "@resonance/ui";
import { NextIcon } from "@resonance/ui/icons";
import { useRouter } from "next/navigation";
import { RegisterPrompt } from "../components/auth-link-prompt";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useLoginScreen } from "../hooks/useAuth";

export const LoginScreen = () => {
  const router = useRouter();
  const { formData, errors, handleChange, handleLogin, isPending } =
    useLoginScreen();

  return (
    <AuthWrapper authLabel="Welcome back 😎">
      <Container as="form" noValidate onSubmit={handleLogin}>
        <Container className="mb-4">
          <Input
            placeholder="example@mail.com"
            label="Email Address"
            type="email"
            required
            value={formData.email}
            onChange={handleChange("email")}
            error={errors.email}
          />
        </Container>
        <Container className="mb-4">
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange("password")}
            error={errors.password}
          />
          <Container className="flex justify-end mt-3">
            <Container
              as="button"
              type="button"
              onClick={() => router.push("/forgot-password")}
            >
              <Text variant="button" className="text-brand-tertiary-text-icons">
                Forgot password?
              </Text>
            </Container>
          </Container>
        </Container>
        <Container className="mt-8">
          <Button
            type="submit"
            className="w-full"
            variant="primary"
            rightIcon={<NextIcon />}
            disabled={isPending}
            loading={isPending}
          >
            Log In
          </Button>
        </Container>
      </Container>
      <RegisterPrompt />
    </AuthWrapper>
  );
};
