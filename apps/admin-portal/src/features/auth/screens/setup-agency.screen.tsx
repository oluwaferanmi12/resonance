"use client";

import { AgencyDetailsFields } from "@/features/settings/components/agency-details-fields";
import { Button, Container } from "@resonance/ui";
import { NextIcon } from "@resonance/ui/icons";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useSetupAgencyScreen } from "../hooks/useRegistration";

export const SetupAgencyScreen = () => {
  const { form, handleBack } = useSetupAgencyScreen();

  return (
    <AuthWrapper step={2} onBack={handleBack} authLabel="Set up your agency">
      <Container
        as="form"
        noValidate
        onSubmit={form.handleSubmit}
        className="flex flex-col gap-6"
      >
        <AgencyDetailsFields form={form} />
        <Container className="pt-6 border-t border-border">
          <Button
            type="submit"
            variant="primary"
            className="w-full"
            rightIcon={<NextIcon />}
          >
            Continue
          </Button>
        </Container>
      </Container>
    </AuthWrapper>
  );
};
