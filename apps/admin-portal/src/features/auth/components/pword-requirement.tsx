import { Container, Text } from "@resonance/ui";
import { CloseIcon, TickIcon } from "@resonance/ui/icons";

// Password rule pill — lights up once its rule is met. Used on the reset
// password screen and in the Settings change-password drawer.
export const PasswordRequirement = ({
  passed,
  requirement,
}: {
  passed: boolean;
  requirement: string;
}) => {
  return (
    <Container
      as="span"
      className={`flex items-center border px-2 py-1 rounded-4xl gap-2 ${passed ? "bg-brand-tertiary-bg-light border-brand-tertiary-border" : "bg-muted border-border"}`}
    >
      <Text
        variant="bodyXSmall"
        className={passed ? "text-primary" : "text-secondary"}
      >
        {requirement}
      </Text>
      {passed ? (
        <TickIcon size={12} className="text-primary" />
      ) : (
        <CloseIcon size={12} className="text-secondary" />
      )}
    </Container>
  );
};
