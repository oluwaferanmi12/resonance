"use client";

import { StatCard } from "@/components/generics/stat-card";
import { useSetBreadcrumb } from "@/context/use-set-breadcrumb";
import { Container, Text } from "@resonance/ui";
import { CleanerIcon, JobIcon, UserIcon } from "@resonance/ui/icons";
import { AgencyBanner } from "../components/details/agency-banner";
import { AgencyInfo } from "../components/details/agency-info";
import { AgencyPlanCard } from "../components/details/agency-plan-card";
import { ReactivateAgencyModal } from "../components/modal/reactivate-agency-modal";
import { SuspendAgencyModal } from "../components/modal/suspend-agency-modal";
import { useAgencyDetailsScreen } from "../hooks/useAgencyDetailsScreen";

export const AgencyDetailsScreen = () => {
  const {
    details,
    isSuspendOpen,
    setIsSuspendOpen,
    isReactivateOpen,
    setIsReactivateOpen,
    handleSuspend,
    handleReactivate,
  } = useAgencyDetailsScreen();

  useSetBreadcrumb(
    [
      { label: "Agencies", href: "/agencies" },
      { label: details?.agency_id_label ?? "…", href: "/agencies" },
    ],
    details?.name ?? "Agency",
  );

  if (!details) {
    return (
      <Container>
        <Text variant="bodySmall" tone="secondary">
          Agency not found.
        </Text>
      </Container>
    );
  }

  return (
    <Container className="flex flex-col gap-6 pb-6">
      <AgencyBanner
        name={details.name}
        agencyIdLabel={details.agency_id_label}
        isSuspended={details.status === "Suspended"}
        onSuspend={() => setIsSuspendOpen(true)}
        onReactivate={() => setIsReactivateOpen(true)}
      />

      <Container className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <AgencyPlanCard
          plan={details.plan}
          subscription={details.subscription}
          price={details.plan_price}
          nextPayment={details.next_payment}
        />
        <StatCard
          label="Total Cleaners"
          value={details.cleaners.toLocaleString()}
          icon={
            <CleanerIcon size={32} className="text-brand-tertiary-text-icons" />
          }
        />
        <StatCard
          label="Total Clients"
          value={details.clients.toLocaleString()}
          icon={<UserIcon size={32} className="text-indigo-text-icons" />}
        />
        <StatCard
          label="Total Jobs"
          value={details.total_jobs.toLocaleString()}
          icon={<JobIcon size={32} className="text-persian-red-text-icons" />}
        />
      </Container>

      <AgencyInfo details={details} />

      <SuspendAgencyModal
        isOpen={isSuspendOpen}
        onClose={() => setIsSuspendOpen(false)}
        onSuspend={handleSuspend}
      />
      <ReactivateAgencyModal
        isOpen={isReactivateOpen}
        onClose={() => setIsReactivateOpen(false)}
        onReactivate={handleReactivate}
      />
    </Container>
  );
};
