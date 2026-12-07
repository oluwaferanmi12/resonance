"use client";

import { Button, Container, Input, PhoneInput } from "@resonance/ui";
import { NextIcon } from "@resonance/ui/icons";
import { AuthLinkPrompt } from "../components/auth-link-prompt";
import { PasswordRequirement } from "../components/pword-requirement";
import { TermsPolicy } from "../components/terms-policy";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useRegisterScreen } from "../hooks/useRegistration";

// Same form as the staff-portal register screen, with Role in place of
// Date of Birth.
export const RegisterScreen = () => {
  const {
    formData,
    errors,
    agreedToTerms,
    setAgreedToTerms,
    requirements,
    allRequirementsMet,
    handleChange,
    handlePhoneChange,
    handleRegister,
  } = useRegisterScreen();

  return (
    <AuthWrapper
      step={1}
      authLabel="Create your Resonance account and get started."
    >
      <Container as="form" noValidate onSubmit={handleRegister}>
        <Container className="mb-4">
          <Input
            label="First Name"
            required
            placeholder="Enter your first name"
            value={formData.first_name}
            onChange={handleChange("first_name")}
            error={errors.first_name}
          />
        </Container>
        <Container className="mb-4">
          <Input
            label="Last Name"
            required
            placeholder="Enter your last name"
            value={formData.last_name}
            onChange={handleChange("last_name")}
            error={errors.last_name}
          />
        </Container>
        <Container className="mb-4">
          <Input
            label="Email Address"
            required
            type="email"
            placeholder="example@mail.com"
            value={formData.email}
            onChange={handleChange("email")}
            error={errors.email}
          />
        </Container>
        <Container className="mb-4">
          <PhoneInput
            label="Phone Number"
            required
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handlePhoneChange}
            error={errors.phone}
          />
        </Container>
        <Container className="mb-4">
          <Input
            label="Role"
            required
            placeholder="Enter your role in your agency"
            value={formData.role}
            onChange={handleChange("role")}
            error={errors.role}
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
        </Container>
        <Container className="flex items-center gap-2 flex-wrap">
          {requirements.map((rule) => (
            <PasswordRequirement
              key={rule.label}
              requirement={rule.label}
              passed={rule.passed}
            />
          ))}
        </Container>
        <Container className="mt-6">
          <TermsPolicy checked={agreedToTerms} onChange={setAgreedToTerms} />
        </Container>
        <Container className="mt-8">
          <Button
            type="submit"
            variant="primary"
            className="w-full"
            rightIcon={<NextIcon />}
            disabled={!agreedToTerms || !allRequirementsMet}
          >
            Create Account
          </Button>
        </Container>
      </Container>
      <AuthLinkPrompt
        prompt="Already have an account?"
        linkLabel="Log In"
        href="/login"
      />
    </AuthWrapper>
  );
};
