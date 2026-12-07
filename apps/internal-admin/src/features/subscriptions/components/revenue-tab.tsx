"use client";

import { StatCard } from "@/components/generics/stat-card";
import { TableFilter } from "@/components/generics/table/table-filter";
import { Container } from "@resonance/ui";
import { FinancialIcon } from "@resonance/ui/icons";
import { useRevenueTab } from "../hooks/useRevenueTab";
import { TransactionsTable } from "../table/transactions.table";
import { RevenueFilterContent } from "./revenue-filter-content";

export const RevenueTab = () => {
  const {
    totalRevenue,
    transactions,
    count,
    agencyOptions,
    search,
    setSearch,
    filters,
    setFilters,
    handleExport,
  } = useRevenueTab();

  return (
    <>
      <Container className="shrink-0 mb-6">
        <StatCard
          label="Total Revenue"
          value={totalRevenue}
          icon={
            <FinancialIcon
              size={24}
              className="text-brand-secondary-text-icons"
            />
          }
        />
      </Container>
      <TableFilter
        title="Transaction history"
        count={count}
        searchValue={search}
        onSearchChange={setSearch}
        onExport={handleExport}
        renderFilterContent={({ onCancel, onSave }) => (
          <RevenueFilterContent
            value={filters}
            agencyOptions={agencyOptions}
            onApply={setFilters}
            onCancel={onCancel}
            onSave={onSave}
          />
        )}
      />
      <Container className="flex-1 min-h-0">
        <TransactionsTable data={transactions} />
      </Container>
    </>
  );
};
