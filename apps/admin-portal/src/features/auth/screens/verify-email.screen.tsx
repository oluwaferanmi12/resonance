"use client";

import { Button, Container, OtpInput, Text } from "@resonance/ui";
import { TickIcon } from "@resonance/ui/icons";
import Image from "next/image";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useVerifyEmailScreen } from "../hooks/useRegistration";

// Same screen as the staff/client-portal verify email.
export const VerifyEmailScreen = () => {
  const {
    email,
    otp,
    setOtp,
    otpError,
    resendCountdown,
    handleVerifyEmail,
    handleResendOtp,
    handleBack,
  } = useVerifyEmailScreen();

  return (
    <AuthWrapper
      step={1}
      onBack={handleBack}
      authLabel="Verify your email address"
      subAuthLabel={
        <>
          <Text className="text-secondary" variant="bodySmall">
            Enter the 6-digit code sent to your email address
          </Text>
          <Text className="text-brand-secondary-text-icons" variant="bodySmall">
            {email}
          </Text>
        </>
      }
    >
      <Container as="form" onSubmit={handleVerifyEmail}>
        <Container className="flex justify-center mb-8">
          <Image
            src="/assets/svgs/message-sent.svg"
            alt=""
            width={200}
            height={200}
          />
        </Container>
        <OtpInput value={otp} onChange={setOtp} error={otpError} />
        <Container className="mt-8">
          <Button
            type="submit"
            variant="primary"
            className="w-full"
            rightIcon={<TickIcon size={20} />}
            disabled={otp.length < 6}
          >
            Verify Account
          </Button>
        </Container>
      </Container>
      <Container className="mt-6">
        <Text className="text-center text-primary" variant="bodySmall">
          Yet to receive the code?{"  "}
          {resendCountdown > 0 ? (
            <Text
              as="span"
              variant="button"
              className="text-brand-tertiary-text-icons"
            >
              Resend in {resendCountdown}s
            </Text>
          ) : (
            <Container as="button" type="button" onClick={handleResendOtp}>
              <Text variant="button" className="text-brand-tertiary-text-icons">
                Resend code
              </Text>
            </Container>
          )}
        </Text>
      </Container>
    </AuthWrapper>
  );
};
