"use client";

import { TableFilter } from "@/components/generics/table/table-filter";
import { useSetBreadcrumb } from "@/context/use-set-breadcrumb";
import { Container } from "@resonance/ui";
import { AuditFilterContent } from "../components/audit-filter-content";
import { ActionLogDrawer } from "../components/drawer/action-log-drawer";
import { useAuditScreen } from "../hooks/useAuditScreen";
import { AuditTable } from "../table/audit.table";

export const AuditScreen = () => {
  useSetBreadcrumb([{ label: "Audit", href: "/teams/audit" }]);
  const {
    entries,
    count,
    search,
    setSearch,
    filters,
    setFilters,
    viewingEntry,
    setViewingEntry,
    handleExport,
  } = useAuditScreen();

  return (
    <Container className="h-full flex flex-col pb-3">
      <TableFilter
        title="Team activity log"
        count={count}
        searchValue={search}
        onSearchChange={setSearch}
        onExport={handleExport}
        renderFilterContent={({ onCancel, onSave }) => (
          <AuditFilterContent
            value={filters}
            onApply={setFilters}
            onCancel={onCancel}
            onSave={onSave}
          />
        )}
      />
      <Container className="flex-1 min-h-0">
        <AuditTable data={entries} onView={setViewingEntry} />
      </Container>

      <ActionLogDrawer
        entry={viewingEntry}
        onClose={() => setViewingEntry(null)}
      />
    </Container>
  );
};
