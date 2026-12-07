import { downloadCsv } from "@/shared/utils/download-csv";
import { useMemo, useState } from "react";
import {
  SubscriptionTransaction,
  TransactionFilters,
} from "../types/transaction.type";
import {
  PLACEHOLDER_TOTAL_REVENUE,
  PLACEHOLDER_TRANSACTIONS,
} from "../utils/revenue-placeholder";
import { formatAmount } from "../utils/format-amount";

const CSV_HEADERS = [
  "Agency ID",
  "Agency",
  "Plan",
  "Free Trial",
  "Amount",
  "Date",
  "Status",
];

const toCsv = (transactions: SubscriptionTransaction[]) =>
  [
    CSV_HEADERS,
    ...transactions.map((t) => [
      t.agency_id_label,
      t.agency_name,
      t.plan,
      t.is_free_trial ? "Yes" : "No",
      formatAmount(t.amount),
      `${t.date} ${t.time}`,
      t.status,
    ]),
  ]
    .map((row) => row.map((value) => `"${value}"`).join(","))
    .join("\n");

const isWithinDates = (
  transaction: SubscriptionTransaction,
  filters: TransactionFilters,
) => {
  const date = new Date(transaction.date).getTime();
  const from = filters.dateFrom
    ? new Date(`${filters.dateFrom}T00:00:00`).getTime()
    : -Infinity;
  const to = filters.dateTo
    ? new Date(`${filters.dateTo}T23:59:59`).getTime()
    : Infinity;

  return date >= from && date <= to;
};

export const useRevenueTab = () => {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<TransactionFilters>({});

  const agencyOptions = useMemo(
    () =>
      [...new Set(PLACEHOLDER_TRANSACTIONS.map((t) => t.agency_name))].map(
        (name) => ({ label: name, value: name }),
      ),
    [],
  );

  const transactions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return PLACEHOLDER_TRANSACTIONS.filter(
      (t) =>
        (!query ||
          t.agency_name.toLowerCase().includes(query) ||
          t.agency_id_label.toLowerCase().includes(query)) &&
        (!filters.agency || t.agency_name === filters.agency) &&
        (!filters.plan || t.plan === filters.plan) &&
        isWithinDates(t, filters),
    );
  }, [search, filters]);

  const handleExport = () => {
    downloadCsv(toCsv(transactions), "transaction-history.csv");
  };

  return {
    totalRevenue: formatAmount(PLACEHOLDER_TOTAL_REVENUE),
    transactions,
    count: transactions.length,
    agencyOptions,
    search,
    setSearch,
    filters,
    setFilters,
    handleExport,
  };
};
