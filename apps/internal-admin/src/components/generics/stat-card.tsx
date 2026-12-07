import { Container, Text } from "@resonance/ui";
import { ReactNode } from "react";

export const StatCard = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: ReactNode;
}) => {
  return (
    <Container className="bg-background rounded-2xl px-3.5 py-4 flex items-center gap-2">
      <Container className="size-8 shrink-0 flex items-center justify-center">
        {icon}
      </Container>
      <Container className="min-w-0">
        <Text variant="bodyXSmall" tone="secondary">
          {label}
        </Text>
        <Text variant="h4" tone="primary" className="mt-1 truncate">
          {value}
        </Text>
      </Container>
    </Container>
  );
};
