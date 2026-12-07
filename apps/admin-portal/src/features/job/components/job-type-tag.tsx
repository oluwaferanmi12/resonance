import { Container, Text } from "@resonance/ui";
import { CleaningSiteIcon } from "@resonance/ui/icons";

interface JobTypeTagProps {
  label: string;
  // An emoji picked for the job type in Settings; falls back to the site icon.
  emoji?: string;
}

export const JobTypeTag = ({ label, emoji }: JobTypeTagProps) => {
  return (
    <Container className="inline-flex items-center gap-1 bg-muted rounded-md px-2 py-1">
      {emoji ? (
        <Text as="span" variant="bodyXSmall" aria-hidden>
          {emoji}
        </Text>
      ) : (
        <CleaningSiteIcon size={14} className="text-secondary" />
      )}
      <Text variant="bodyXSmall" tone="primary">
        {label}
      </Text>
    </Container>
  );
};
