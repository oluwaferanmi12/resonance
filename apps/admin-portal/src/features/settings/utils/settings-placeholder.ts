import { AgencyAccountInfo, AgencyBusinessInfo } from "../types/settings.type";

// Placeholder data matching the design — replace with a service and query
// hook once the API has an agency settings endpoint.

export const PLACEHOLDER_ACCOUNT_INFO: AgencyAccountInfo = {
  phone: "+44 12345678",
  role_in_agency: "Owner",
  date_registered: "11 June 2026 • 11:55 PM",
  account_role: "Super Admin",
  account_status: "Active",
};

export const PLACEHOLDER_BUSINESS_INFO: AgencyBusinessInfo = {
  agency_name: "Resonance Cleaning",
  business_type: "Sole Trader",
  registration_number: "1234567890",
  operating_country: "England",
  business_location: "24 King Street, Manchester, M2 6AG",
  public_liability_insurance: "NO",
  employers_liability_insurance: "Not Applicable",
};

// Option lists for the Edit Account drawer. Postcodes and addresses are
// placeholders until there's a postcode lookup endpoint.
export const BUSINESS_TYPE_OPTIONS = [
  { label: "Sole Trader", value: "Sole Trader" },
  { label: "Limited Company", value: "Limited Company" },
  { label: "Partnership", value: "Partnership" },
];

export const OPERATING_COUNTRY_OPTIONS = [
  { label: "England", value: "England" },
  { label: "Scotland", value: "Scotland" },
  { label: "Wales", value: "Wales" },
  { label: "Northern Ireland", value: "Northern Ireland" },
];

export const ADDRESSES_BY_POSTCODE: Record<string, string[]> = {
  "M2 6AG": ["24 King Street, Manchester, M2 6AG", "26 King Street, Manchester, M2 6AG"],
  "M1 1AE": ["1 Piccadilly Gardens, Manchester, M1 1AE"],
  "LS1 4AP": ["10 Park Row, Leeds, LS1 4AP"],
};

export const POSTCODE_OPTIONS = Object.keys(ADDRESSES_BY_POSTCODE).map(
  (postcode) => ({ label: postcode, value: postcode }),
);

export const PLACEHOLDER_POSTCODE = "M2 6AG";
