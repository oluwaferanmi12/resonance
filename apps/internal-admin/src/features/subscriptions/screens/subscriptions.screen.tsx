"use client";

import { TableFilter } from "@/components/generics/table/table-filter";
import { Tabs } from "@/components/generics/tabs";
import { useSetBreadcrumb } from "@/context/use-set-breadcrumb";
import { Container } from "@resonance/ui";
import { ReactivatePlanModal } from "../components/modal/reactivate-plan-modal";
import { SuspendPlanModal } from "../components/modal/suspend-plan-modal";
import { RevenueTab } from "../components/revenue-tab";
import { useSubscriptionsScreen } from "../hooks/useSubscriptionsScreen";
import { SubscriptionPlansTable } from "../table/subscription-plans.table";

export const SubscriptionsScreen = () => {
  useSetBreadcrumb([{ label: "Subscriptions", href: "/subscriptions" }]);
  const {
    activeTab,
    setActiveTab,
    plans,
    count,
    isLoading,
    isError,
    search,
    setSearch,
    suspendingPlan,
    setSuspendingPlan,
    reactivatingPlan,
    setReactivatingPlan,
    handleSuspend,
    handleReactivate,
    isSuspending,
    isReactivating,
    handleExport,
  } = useSubscriptionsScreen();

  return (
    <Container className="h-full flex flex-col pb-3">
      <Container className="shrink-0">
        <Tabs
          tabs={[
            {
              label: "Subscription Plans",
              action: () => setActiveTab("plans"),
            },
            { label: "Revenue", action: () => setActiveTab("revenue") },
          ]}
        />
      </Container>

      {activeTab === "revenue" && <RevenueTab />}
      {activeTab === "plans" && (
        <>
          <TableFilter
            title="All Plans"
            count={count}
            searchValue={search}
            onSearchChange={setSearch}
            onExport={handleExport}
          />
          <Container className="flex-1 min-h-0">
            <SubscriptionPlansTable
              data={plans}
              isLoading={isLoading}
              isError={isError}
              onSuspend={setSuspendingPlan}
              onReactivate={setReactivatingPlan}
            />
          </Container>
        </>
      )}

      <SuspendPlanModal
        isOpen={!!suspendingPlan}
        onClose={() => setSuspendingPlan(null)}
        onSuspend={handleSuspend}
        isPending={isSuspending}
      />
      <ReactivatePlanModal
        isOpen={!!reactivatingPlan}
        onClose={() => setReactivatingPlan(null)}
        onReactivate={handleReactivate}
        isPending={isReactivating}
      />
    </Container>
  );
};
