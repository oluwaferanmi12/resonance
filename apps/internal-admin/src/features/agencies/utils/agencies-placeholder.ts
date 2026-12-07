import {
  Agency,
  AgencyDetails,
  AgencyPlan,
  AgencyStats,
} from "../types/agency.type";

// Placeholder data matching the design — replace with a service and query
// hook once the API has agency endpoints.

export const PLACEHOLDER_AGENCY_STATS: AgencyStats = {
  total_agencies: 100,
  total_cleaners: 5876,
  total_clients: 5000,
  active_subscriptions: 99,
};

const ROW_PATTERN: Pick<Agency, "plan" | "subscription" | "status">[] = [
  { plan: "Starters", subscription: "Active", status: "Active" },
  { plan: "Starters", subscription: "Free Trial", status: "Active" },
  { plan: "Growth", subscription: "Active", status: "Active" },
  { plan: "Business", subscription: "Active", status: "Active" },
  { plan: "Business", subscription: "Active", status: "Active" },
  { plan: "Business", subscription: "Active", status: "Active" },
  { plan: "Business", subscription: "Active", status: "Suspended" },
  { plan: "Starters", subscription: "Free Trial", status: "Active" },
  { plan: "Starters", subscription: "Free Trial", status: "Active" },
];

export const PLACEHOLDER_AGENCIES: Agency[] = Array.from(
  { length: 40 },
  (_, index) => ({
    agency_id: index + 1,
    agency_id_label: `AG-${String(index + 1).padStart(3, "0")}`,
    name: index === 0 ? "Resonance Cleaning" : "Micreed Cleaning",
    location: "England",
    cleaners: 100,
    clients: 45,
    joined_date: "11 July 2026",
    joined_time: "05:55 PM",
    ...ROW_PATTERN[index % ROW_PATTERN.length],
  }),
);

const PLAN_PRICE: Record<AgencyPlan, string> = {
  Starters: "£49",
  Growth: "£99",
  Business: "£199",
};

export const getPlaceholderAgencyDetails = (
  agencyId: number,
): AgencyDetails | undefined => {
  const agency = PLACEHOLDER_AGENCIES.find((a) => a.agency_id === agencyId);
  if (!agency) return undefined;

  return {
    ...agency,
    plan_price: PLAN_PRICE[agency.plan],
    next_payment: "05/10/26",
    total_jobs: 99,
    owner: {
      first_name: "Micheal",
      last_name: "Angelo",
      email: "ekitifountain@icloud.com",
      phone: "+44 12345678",
      role_in_agency: "Owner",
      date_registered: "11 June 2026 • 11:55 PM",
      account_role: "Super Admin",
    },
    business: {
      business_type: "Sole Trader",
      registration_number: "1234567890",
      operating_country: agency.location,
      business_location: "24 King Street, Manchester, M2 6AG",
      public_liability_insurance: "NO",
      employers_liability_insurance: "Not Applicable",
    },
  };
};
