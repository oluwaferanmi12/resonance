import { Container } from "@resonance/ui";
import { ReactNode } from "react";

// Same card/divider pair the cleaner details tabs use in admin-portal.
export const DetailsCard = ({ children }: { children: ReactNode }) => {
  return (
    <Container className="bg-surface border border-border rounded-xl px-5 py-4">
      {children}
    </Container>
  );
};

export const DetailsSectionDivider = () => {
  return (
    <Container className="h-[0.5px] w-full my-4 border border-border"></Container>
  );
};
