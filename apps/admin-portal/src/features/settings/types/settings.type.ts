// NOTE: provisional — the admin profile endpoint only returns name, email and
// dob, so the rest of this shape comes from the design and needs confirming
// once the agency settings endpoint exists.

export interface AgencyAccountInfo {
  phone: string;
  role_in_agency: string;
  date_registered: string;
  account_role: string;
  account_status: string;
}

export interface AgencyBusinessInfo {
  agency_name: string;
  logo_url?: string;
  business_type: string;
  registration_number: string;
  operating_country: string;
  business_location: string;
  public_liability_insurance: string;
  employers_liability_insurance: string;
}

export type YesNo = "YES" | "NO";
export type EmployersInsurance = YesNo | "Not Applicable";
