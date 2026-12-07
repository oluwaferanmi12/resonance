import { useMemo, useState } from "react";
import { useToast } from "@/shared/toast";
import { downloadCsv } from "@/shared/utils/download-csv";
import { Agency, AgencyFilters, AgencyStatus } from "../types/agency.type";
import {
  PLACEHOLDER_AGENCIES,
  PLACEHOLDER_AGENCY_STATS,
} from "../utils/agencies-placeholder";

const CSV_HEADERS = [
  "Agency ID",
  "Agency",
  "Location",
  "Plan",
  "Subscription",
  "Cleaners",
  "Clients",
  "Date Joined",
  "Status",
];

const toCsv = (agencies: Agency[]) =>
  [
    CSV_HEADERS,
    ...agencies.map((agency) => [
      agency.agency_id_label,
      agency.name,
      agency.location,
      agency.plan,
      agency.subscription,
      agency.cleaners,
      agency.clients,
      `${agency.joined_date} ${agency.joined_time}`,
      agency.status,
    ]),
  ]
    .map((row) => row.map((value) => `"${value}"`).join(","))
    .join("\n");

const isWithinDates = (agency: Agency, filters: AgencyFilters) => {
  const joined = new Date(agency.joined_date).getTime();
  const from = filters.dateFrom
    ? new Date(`${filters.dateFrom}T00:00:00`).getTime()
    : -Infinity;
  const to = filters.dateTo
    ? new Date(`${filters.dateTo}T23:59:59`).getTime()
    : Infinity;

  return joined >= from && joined <= to;
};

export const useAgenciesScreen = () => {
  const { addToast } = useToast();

  // Held in state so suspend/reactivate can update the placeholder rows —
  // these become mutations and a list refetch once the API has agency
  // endpoints.
  const [allAgencies, setAllAgencies] = useState(PLACEHOLDER_AGENCIES);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<AgencyFilters>({});
  const [suspendingAgency, setSuspendingAgency] = useState<Agency | null>(null);
  const [reactivatingAgency, setReactivatingAgency] = useState<Agency | null>(
    null,
  );

  const agencies = useMemo(() => {
    const query = search.trim().toLowerCase();

    return allAgencies.filter(
      (agency) =>
        (!query ||
          agency.name.toLowerCase().includes(query) ||
          agency.agency_id_label.toLowerCase().includes(query)) &&
        (!filters.location || agency.location === filters.location) &&
        (!filters.plan || agency.plan === filters.plan) &&
        (!filters.status || agency.status === filters.status) &&
        isWithinDates(agency, filters),
    );
  }, [allAgencies, search, filters]);

  const updateStatus = (agencyId: number, status: AgencyStatus) => {
    setAllAgencies((prev) =>
      prev.map((agency) =>
        agency.agency_id === agencyId ? { ...agency, status } : agency,
      ),
    );
  };

  const handleSuspend = () => {
    if (!suspendingAgency) return;
    updateStatus(suspendingAgency.agency_id, "Suspended");
    addToast({
      variant: "success",
      title: "Agency suspended",
      description: `${suspendingAgency.name} has been suspended.`,
    });
    setSuspendingAgency(null);
  };

  const handleReactivate = () => {
    if (!reactivatingAgency) return;
    updateStatus(reactivatingAgency.agency_id, "Active");
    addToast({
      variant: "success",
      title: "Agency reactivated",
      description: `${reactivatingAgency.name} has been reactivated.`,
    });
    setReactivatingAgency(null);
  };

  const handleExport = () => {
    downloadCsv(toCsv(agencies), "agencies.csv");
  };

  return {
    agencies,
    stats: PLACEHOLDER_AGENCY_STATS,
    suspendingAgency,
    setSuspendingAgency,
    reactivatingAgency,
    setReactivatingAgency,
    handleSuspend,
    handleReactivate,
    count: agencies.length,
    search,
    setSearch,
    filters,
    setFilters,
    handleExport,
  };
};
