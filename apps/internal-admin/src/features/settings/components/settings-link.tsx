import { Container, Text } from "@resonance/ui";
import { NextIcon } from "@resonance/ui/icons";

interface SettingsLinkProps {
  label: string;
  onClick?: () => void;
}

export const SettingsLink = ({ label, onClick }: SettingsLinkProps) => {
  return (
    <Container
      as="button"
      type="button"
      onClick={onClick}
      className="flex items-center gap-4 cursor-pointer"
    >
      <Text variant="bodySmall" tone="primary">
        {label}
      </Text>
      <NextIcon size={20} className="text-brand-secondary-text-icons" />
    </Container>
  );
};
