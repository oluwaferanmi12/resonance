import { useToast } from "@/shared/toast";
import { downloadCsv } from "@/shared/utils/download-csv";
import { useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { SubscriptionPlan } from "../types/subscription.type";
import { formatAmount } from "../utils/format-amount";
import {
  SUBSCRIPTIONS_QUERY_KEY,
  useReactivateSubscription,
  useSubscriptions,
  useSuspendSubscription,
} from "./subscription.hooks";

export type SubscriptionsTab = "plans" | "revenue";

// get-list is paged but returns no total, so the table can't page against
// the server — fetch the API's max page size and page through it locally.
const LIST_PARAMS = { page: 1, size: 100 };

const CSV_HEADERS = [
  "Plan Name",
  "Amount",
  "No of Subscribers",
  "Occurrence",
  "Status",
];

const toCsv = (plans: SubscriptionPlan[]) =>
  [
    CSV_HEADERS,
    ...plans.map((plan) => [
      plan.name,
      formatAmount(plan.amount),
      plan.subscribers,
      plan.occurence,
      plan.is_active ? "Active" : "Suspended",
    ]),
  ]
    .map((row) => row.map((value) => `"${value}"`).join(","))
    .join("\n");

const getErrorMessage = (e: unknown, fallback: string) => {
  const detail = (e as { response?: { data?: { detail?: unknown } } })
    ?.response?.data?.detail;
  return typeof detail === "string" && detail ? detail : fallback;
};

export const useSubscriptionsScreen = () => {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState<SubscriptionsTab>("plans");
  const [search, setSearch] = useState("");
  const [suspendingPlan, setSuspendingPlan] = useState<SubscriptionPlan | null>(
    null,
  );
  const [reactivatingPlan, setReactivatingPlan] =
    useState<SubscriptionPlan | null>(null);

  const { data, isLoading, isError } = useSubscriptions(LIST_PARAMS);

  const plans = useMemo(() => {
    const allPlans = data ?? [];
    const query = search.trim().toLowerCase();
    return query
      ? allPlans.filter((plan) => plan.name.toLowerCase().includes(query))
      : allPlans;
  }, [data, search]);

  const refetchPlans = () =>
    queryClient.invalidateQueries({ queryKey: [SUBSCRIPTIONS_QUERY_KEY] });

  const { mutate: suspend, isPending: isSuspending } = useSuspendSubscription(
    () => {
      addToast({
        variant: "success",
        title: "Subscription suspended",
        description: `${suspendingPlan?.name} has been suspended.`,
      });
      setSuspendingPlan(null);
      refetchPlans();
    },
    (e) => {
      addToast({
        variant: "error",
        title: "Could not suspend subscription",
        description: getErrorMessage(
          e,
          "Something went wrong. Please try again.",
        ),
      });
    },
  );

  const { mutate: reactivate, isPending: isReactivating } =
    useReactivateSubscription(
      () => {
        addToast({
          variant: "success",
          title: "Subscription reactivated",
          description: `${reactivatingPlan?.name} has been reactivated.`,
        });
        setReactivatingPlan(null);
        refetchPlans();
      },
      (e) => {
        addToast({
          variant: "error",
          title: "Could not reactivate subscription",
          description: getErrorMessage(
            e,
            "Something went wrong. Please try again.",
          ),
        });
      },
    );

  const handleSuspend = () => {
    if (!suspendingPlan) return;
    suspend({ subscription_id: suspendingPlan.subscription_id });
  };

  const handleReactivate = () => {
    if (!reactivatingPlan) return;
    reactivate({ subscription_id: reactivatingPlan.subscription_id });
  };

  const handleExport = () => {
    downloadCsv(toCsv(plans), "subscription-plans.csv");
  };

  return {
    activeTab,
    setActiveTab,
    plans,
    count: plans.length,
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
  };
};
