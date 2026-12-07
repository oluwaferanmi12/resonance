// NOTE: provisional — the API has no revenue/transaction endpoint yet, so
// this shape comes from the design and needs confirming once it exists.

export type TransactionPlan = "Starter" | "Growth" | "Business";

export type TransactionStatus = "Paid" | "Activated";

export interface SubscriptionTransaction {
  transaction_id: number;
  agency_name: string;
  agency_id_label: string;
  plan: TransactionPlan;
  is_free_trial: boolean;
  amount: number;
  date: string;
  time: string;
  status: TransactionStatus;
}

export interface TransactionFilters {
  agency?: string;
  plan?: string;
  dateFrom?: string;
  dateTo?: string;
}
