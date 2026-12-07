import { Button, Container, Text } from "@resonance/ui";
import { EditIcon } from "@resonance/ui/icons";

interface AgencyBannerProps {
  agencyName: string;
  email: string;
  logoUrl?: string;
  onEdit?: () => void;
}

export const AgencyBanner = ({
  agencyName,
  email,
  logoUrl,
  onEdit,
}: AgencyBannerProps) => {
  return (
    <Container className="bg-background rounded-2xl px-6 py-5 flex items-center justify-between gap-3">
      <Container className="flex items-center gap-5 min-w-0">
        {/* Empty until the agency has uploaded a logo. */}
        <Container className="w-16 h-16 rounded-xl bg-surface shrink-0 flex items-center justify-center overflow-hidden">
          {logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoUrl}
              alt={agencyName}
              className="max-w-12 max-h-12 object-contain"
            />
          )}
        </Container>
        <Container className="min-w-0">
          <Text variant="h5" tone="primary">
            {agencyName}
          </Text>
          <Text variant="bodySmall" tone="secondary" className="truncate">
            {email}
          </Text>
        </Container>
      </Container>
      <Button
        variant="primary"
        onClick={onEdit}
        leftIcon={<EditIcon size={20} className="text-inverted" />}
      >
        Edit
      </Button>
    </Container>
  );
};
