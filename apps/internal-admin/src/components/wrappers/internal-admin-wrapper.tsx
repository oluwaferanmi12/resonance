import { Container } from "@resonance/ui";
import React, { ReactNode } from "react";

export const InternalAdminWrapper = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <Container className={`px-8.5 ${className ?? ""}`}>{children}</Container>;
};
