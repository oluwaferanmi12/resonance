"use client";
import { Container } from "@resonance/ui";
import { useSetBreadcrumb } from "@/context/use-set-breadcrumb";

export const DashboardScreen = () => {
  useSetBreadcrumb([{ label: "Dashboard", href: "/dashboard" }]);

  return <Container />;
};
