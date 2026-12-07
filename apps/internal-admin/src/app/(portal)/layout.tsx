"use client";

import { InternalAdminWrapper } from "@/components/wrappers/internal-admin-wrapper";
import { SideNav } from "@/components/wrappers/side-nav";
import { TopNav } from "@/components/wrappers/top-nav";
import { BreadcrumbProvider } from "@/context/breadcrumb-context";
import { AuthGuard } from "@/shared/providers/auth-guard";
import { Container } from "@resonance/ui";
import { ReactNode } from "react";

function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <Container className="h-screen overflow-hidden bg-surface flex">
        <SideNav />
        <Container className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
          <BreadcrumbProvider>
            <TopNav />
            <Container className="flex-1 min-h-0 overflow-y-auto">
              <InternalAdminWrapper className="h-full">
                {children}
              </InternalAdminWrapper>
            </Container>
          </BreadcrumbProvider>
        </Container>
      </Container>
    </AuthGuard>
  );
}

export default PortalLayout;
