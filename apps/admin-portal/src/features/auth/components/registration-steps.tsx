import { Container } from "@resonance/ui";

const TOTAL_STEPS = 3;

// Same progress bar as the staff-portal onboarding steps: account, agency,
// plan.
export const RegistrationSteps = ({ activeStep }: { activeStep: number }) => {
  return (
    <Container className="w-full flex items-center gap-2 mb-7">
      {Array.from({ length: TOTAL_STEPS }).map((_, index) => (
        <Container
          key={index}
          className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
            index < activeStep ? "bg-brand-tertiary-bg-bold" : "bg-tertiary"
          }`}
        />
      ))}
    </Container>
  );
};
