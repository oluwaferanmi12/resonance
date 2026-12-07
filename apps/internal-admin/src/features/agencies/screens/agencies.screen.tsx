"use client";

import { StatCard } from "@/components/generics/stat-card";
import { TableFilter } from "@/components/generics/table/table-filter";
import { useSetBreadcrumb } from "@/context/use-set-breadcrumb";
import { Container } from "@resonance/ui";
import {
  AgencyIcon,
  CleanerIcon,
  SubscriptionIcon,
  UserIcon,
} from "@resonance/ui/icons";
import { AgenciesFilterContent } from "../components/agencies-filter-content";
import { ReactivateAgencyModal } from "../components/modal/reactivate-agency-modal";
import { SuspendAgencyModal } from "../components/modal/suspend-agency-modal";
import { useAgenciesScreen } from "../hooks/useAgenciesScreen";
import { AgenciesTable } from "../table/agencies.table";

export const AgenciesScreen = () => {
  useSetBreadcrumb([{ label: "Agencies", href: "/agencies" }]);
  const {
    agencies,
    stats,
    count,
    search,
    setSearch,
    filters,
    setFilters,
    suspendingAgency,
    setSuspendingAgency,
    reactivatingAgency,
    setReactivatingAgency,
    handleSuspend,
    handleReactivate,
    handleExport,
  } = useAgenciesScreen();

  return (
    <Container className="h-full flex flex-col pb-3">
      <Container className="shrink-0 grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Agencies"
          value={stats.total_agencies.toLocaleString()}
          icon={
            <AgencyIcon size={32} className="text-brand-secondary-text-icons" />
          }
        />
        <StatCard
          label="Total Cleaners"
          value={stats.total_cleaners.toLocaleString()}
          icon={
            <CleanerIcon size={32} className="text-brand-tertiary-text-icons" />
          }
        />
        <StatCard
          label="Total Clients"
          value={stats.total_clients.toLocaleString()}
          icon={<UserIcon size={32} className="text-indigo-text-icons" />}
        />
        <StatCard
          label="Active Subscriptions"
          value={stats.active_subscriptions.toLocaleString()}
          icon={<SubscriptionIcon size={32} className="text-blue-text-icons" />}
        />
      </Container>
      <TableFilter
        title="All agencies"
        count={count}
        searchValue={search}
        onSearchChange={setSearch}
        onExport={handleExport}
        renderFilterContent={({ onCancel, onSave }) => (
          <AgenciesFilterContent
            value={filters}
            onApply={setFilters}
            onCancel={onCancel}
            onSave={onSave}
          />
        )}
      />
      <Container className="flex-1 min-h-0">
        <AgenciesTable
          data={agencies}
          onSuspend={setSuspendingAgency}
          onReactivate={setReactivatingAgency}
        />
      </Container>

      <SuspendAgencyModal
        isOpen={!!suspendingAgency}
        onClose={() => setSuspendingAgency(null)}
        onSuspend={handleSuspend}
      />
      <ReactivateAgencyModal
        isOpen={!!reactivatingAgency}
        onClose={() => setReactivatingAgency(null)}
        onReactivate={handleReactivate}
      />
    </Container>
  );
};
