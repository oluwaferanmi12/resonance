import { Container } from "@resonance/ui";
import React from "react";
import { GuestGuard } from "@/shared/providers/guest-guard";

function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <GuestGuard>
      <Container className="bg-background min-h-screen">{children}</Container>
    </GuestGuard>
  );
}

export default AuthLayout;
