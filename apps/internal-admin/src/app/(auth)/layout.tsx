import { Container } from "@resonance/ui";
import Image from "next/image";
import React from "react";
import { GuestGuard } from "@/shared/providers/guest-guard";

function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <GuestGuard>
      <Container className="min-h-screen bg-background flex justify-center px-4 pt-8 pb-8 overflow-hidden">
        <Container className="w-full max-w-84">
          <Container className="mb-8">
            <Image
              width={64}
              height={47}
              src="/assets/svgs/logo.svg"
              alt="Logo"
            />
          </Container>
          {children}
        </Container>
      </Container>
    </GuestGuard>
  );
}

export default AuthLayout;
