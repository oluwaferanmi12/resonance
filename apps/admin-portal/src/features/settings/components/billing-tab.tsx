"use client";

import { TableFilter } from "@/components/generics/table/table-filter";
import { Container } from "@resonance/ui";
import { useBillingTab } from "../hooks/useBillingTab";
import { BillingHistoryTable } from "../table/billing-history.table";
import { BillingFilterContent } from "./billing-filter-content";
import { CurrentPlanCard } from "./current-plan-card";
import { BillingDetailsDrawer } from "./drawer/billing-details-drawer";
import { ChoosePlanDrawer } from "./drawer/choose-plan-drawer";
import { CancelSubscriptionModal } from "./modal/cancel-subscription-modal";

export const BillingTab = () => {
  const {
    subscription,
    history,
    count,
    isLoading,
    viewingItem,
    openViewItem,
    closeViewItem,
    isChoosePlanOpen,
    openChoosePlan,
    closeChoosePlan,
    handleChoosePlan,
    isCancelOpen,
    openCancel,
    closeCancel,
    handleCancelSubscription,
    handleResumePlan,
  } = useBillingTab();

  return (
    <Container className="flex-1 min-h-0 flex flex-col gap-6">
      <CurrentPlanCard
        subscription={subscription}
        onChangePlan={openChoosePlan}
        onCancelSubscription={openCancel}
        onResumePlan={handleResumePlan}
      />

      <Container className="flex-1 min-h-0 flex flex-col">
        <TableFilter
          title="History"
          count={count}
          renderFilterContent={({ onCancel, onSave }) => (
            <BillingFilterContent onCancel={onCancel} onSave={onSave} />
          )}
        />
        <Container className="flex-1 min-h-96">
          <BillingHistoryTable
            data={history}
            isLoading={isLoading}
            onView={openViewItem}
          />
        </Container>
      </Container>

      <BillingDetailsDrawer item={viewingItem} onClose={closeViewItem} />
      <ChoosePlanDrawer
        isOpen={isChoosePlanOpen}
        currentPlan={subscription.plan}
        onClose={closeChoosePlan}
        onChoose={handleChoosePlan}
      />
      <CancelSubscriptionModal
        isOpen={isCancelOpen}
        accessUntil={subscription.access_until}
        onClose={closeCancel}
        onConfirm={handleCancelSubscription}
      />
    </Container>
  );
};
