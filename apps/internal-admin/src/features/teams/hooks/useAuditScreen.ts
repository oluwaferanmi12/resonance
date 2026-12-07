import { downloadCsv } from "@/shared/utils/download-csv";
import { useMemo, useState } from "react";
import { AuditFilters, AuditLogEntry } from "../types/audit.type";
import { PLACEHOLDER_AUDIT_LOG } from "../utils/audit-placeholder";

const CSV_HEADERS = ["Team Member", "Email", "Feature Engaged", "Action", "Date"];

const toCsv = (entries: AuditLogEntry[]) =>
  [
    CSV_HEADERS,
    ...entries.map((entry) => [
      entry.member_name,
      entry.member_email,
      entry.feature,
      entry.action,
      `${entry.date} ${entry.time}`,
    ]),
  ]
    .map((row) => row.map((value) => `"${value}"`).join(","))
    .join("\n");

const isWithinDates = (entry: AuditLogEntry, filters: AuditFilters) => {
  const date = new Date(entry.date).getTime();
  const from = filters.dateFrom
    ? new Date(`${filters.dateFrom}T00:00:00`).getTime()
    : -Infinity;
  const to = filters.dateTo
    ? new Date(`${filters.dateTo}T23:59:59`).getTime()
    : Infinity;

  return date >= from && date <= to;
};

export const useAuditScreen = () => {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<AuditFilters>({});
  const [viewingEntry, setViewingEntry] = useState<AuditLogEntry | null>(null);

  const entries = useMemo(() => {
    const query = search.trim().toLowerCase();

    return PLACEHOLDER_AUDIT_LOG.filter(
      (entry) =>
        (!query ||
          entry.member_name.toLowerCase().includes(query) ||
          entry.member_email.toLowerCase().includes(query) ||
          entry.action.toLowerCase().includes(query)) &&
        (!filters.member || entry.member_name === filters.member) &&
        (!filters.feature || entry.feature === filters.feature) &&
        (!filters.action || entry.action === filters.action) &&
        isWithinDates(entry, filters),
    );
  }, [search, filters]);

  const handleExport = () => {
    downloadCsv(toCsv(entries), "team-activity-log.csv");
  };

  return {
    entries,
    count: entries.length,
    search,
    setSearch,
    filters,
    setFilters,
    viewingEntry,
    setViewingEntry,
    handleExport,
  };
};
