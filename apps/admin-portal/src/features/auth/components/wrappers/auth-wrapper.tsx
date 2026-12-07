import { Button, Container, Text } from "@resonance/ui";
import { BackIcon } from "@resonance/ui/icons";
import { Col, Row } from "antd";
import Image from "next/image";
import { ReactNode } from "react";
import { RegistrationSteps } from "../registration-steps";

interface AuthWrapperProps {
  children: ReactNode;
  authLabel?: ReactNode;
  subAuthLabel?: ReactNode;
  // Registration step (1-3) — shows the progress bar under the logo.
  step?: number;
  onBack?: () => void;
}

// Same header as the staff-portal auth wrapper (logo, title, subtitle), but
// a single centred column — the agency auth screens have no side image.
export const AuthWrapper = ({
  children,
  authLabel,
  subAuthLabel,
  step,
  onBack,
}: AuthWrapperProps) => {
  return (
    <Row justify="center" className="min-h-screen">
      <Col xs={22} sm={16} md={12} lg={9} xl={7} className="pt-12 pb-12">
        <Container className="pb-6">
          <Image
            width={74}
            height={56}
            src="/assets/svgs/logo.svg"
            alt="logo"
          />
        </Container>
        {step && <RegistrationSteps activeStep={step} />}
        {/* Same Back button as the client-portal auth wrapper. */}
        {onBack && (
          <Container className="pb-6">
            <Button
              type="button"
              variant="neutral"
              size="small"
              leftIcon={<BackIcon size={16} />}
              onClick={onBack}
              className="rounded-full"
            >
              Back
            </Button>
          </Container>
        )}
        {authLabel && (
          <Container className="mb-8">
            <Text className="text-primary" variant="h3">
              {authLabel}
            </Text>
            {subAuthLabel && (
              <Container className="mt-2">
                {typeof subAuthLabel === "string" ? (
                  <Text className="text-secondary" variant="bodySmall">
                    {subAuthLabel}
                  </Text>
                ) : (
                  subAuthLabel
                )}
              </Container>
            )}
          </Container>
        )}
        <Container>{children}</Container>
      </Col>
    </Row>
  );
};
