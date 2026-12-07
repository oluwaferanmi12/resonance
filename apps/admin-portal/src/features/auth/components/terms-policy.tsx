import { Checkbox, Container, Text } from "@resonance/ui";

// Same as the staff-portal terms checkbox.
export const TermsPolicy = ({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
}) => {
  return (
    <Container className="flex items-start gap-2">
      <Checkbox checked={checked} onChange={onChange} />
      <Text className="text-primary" variant="buttonXS">
        I have read and agree to the{" "}
        <Text
          as="span"
          variant="buttonXS"
          className="text-brand-tertiary-text-icons"
        >
          Terms of Use
        </Text>{" "}
        and{" "}
        <Text
          as="span"
          variant="buttonXS"
          className="text-brand-tertiary-text-icons"
        >
          Privacy Policy
        </Text>
      </Text>
    </Container>
  );
};
