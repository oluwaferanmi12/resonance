import { useToast } from "@/shared/toast";
import { useState } from "react";
import {
  BillingHistoryItem,
  BillingPlan,
  CurrentSubscription,
} from "../types/billing.type";
import {
  PLACEHOLDER_BILLING_HISTORY,
  PLACEHOLDER_SUBSCRIPTION,
  PLAN_OPTIONS,
} from "../utils/billing-placeholder";

// Placeholder until there's a billing endpoint — the subscription is held
// locally so changing plan or cancelling shows straight away.
export const useBillingTab = () => {
  const { addToast } = useToast();
  const history = PLACEHOLDER_BILLING_HISTORY;

  const [subscription, setSubscription] = useState<CurrentSubscription>(
    PLACEHOLDER_SUBSCRIPTION,
  );
  const [viewingItem, setViewingItem] = useState<BillingHistoryItem | null>(
    null,
  );
  const [isChoosePlanOpen, setIsChoosePlanOpen] = useState(false);
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  const handleChoosePlan = (plan: BillingPlan) => {
    const option = PLAN_OPTIONS.find((item) => item.plan === plan);
    if (!option) return;
    setSubscription((prev) => ({
      ...prev,
      plan,
      amount: option.amount,
      occurrence: option.occurrence,
      is_trial: false,
      is_cancelled: false,
    }));
    addToast({
      variant: "success",
      title: "Plan changed",
      description: `You're now on the ${plan} plan.`,
    });
    setIsChoosePlanOpen(false);
  };

  const handleCancelSubscription = () => {
    setSubscription((prev) => ({ ...prev, is_cancelled: true }));
    addToast({
      variant: "success",
      title: "Subscription cancelled",
      description: `You'll keep access until ${subscription.access_until}.`,
    });
    setIsCancelOpen(false);
  };

  const handleResumePlan = () => {
    setSubscription((prev) => ({ ...prev, is_cancelled: false }));
    addToast({
      variant: "success",
      title: "Plan resumed",
      description: `Your ${subscription.plan} plan is active again.`,
    });
  };

  return {
    subscription,
    history,
    count: history.length,
    isLoading: false,
    viewingItem,
    openViewItem: setViewingItem,
    closeViewItem: () => setViewingItem(null),
    isChoosePlanOpen,
    openChoosePlan: () => setIsChoosePlanOpen(true),
    closeChoosePlan: () => setIsChoosePlanOpen(false),
    handleChoosePlan,
    isCancelOpen,
    openCancel: () => setIsCancelOpen(true),
    closeCancel: () => setIsCancelOpen(false),
    handleCancelSubscription,
    handleResumePlan,
  };
};
