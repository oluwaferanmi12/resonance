import {
  SubscriptionTransaction,
  TransactionPlan,
} from "../types/transaction.type";

// Placeholder data matching the design — replace with a service and query
// hook once the API has a revenue endpoint.

export const PLACEHOLDER_TOTAL_REVENUE = 1012210;

const PLAN_AMOUNT: Record<TransactionPlan, number> = {
  Starter: 49,
  Growth: 99,
  Business: 199,
};

const ROW_PLANS: TransactionPlan[] = [
  "Starter",
  "Growth",
  "Business",
  "Business",
  "Business",
  "Business",
  "Business",
];

export const PLACEHOLDER_TRANSACTIONS: SubscriptionTransaction[] = [
  {
    transaction_id: 1,
    agency_name: "Resonance Cleaning",
    agency_id_label: "AG-001",
    plan: "Starter",
    is_free_trial: true,
    amount: 0,
    date: "11 July 2026",
    time: "05:55 PM",
    status: "Activated",
  },
  ...Array.from({ length: 11 }, (_, index) => {
    const plan = ROW_PLANS[index % ROW_PLANS.length];
    return {
      transaction_id: index + 2,
      agency_name: "Micheal Cleaning",
      agency_id_label: "AG-002",
      plan,
      is_free_trial: false,
      amount: PLAN_AMOUNT[plan],
      date: "11 July 2026",
      time: "05:55 PM",
      status: "Paid" as const,
    };
  }),
];
