// NOTE: provisional — the API has no agency endpoints yet, so this shape
// comes from the design and needs confirming once they exist.

export type AgencyPlan = "Starters" | "Growth" | "Business";

export type AgencySubscription = "Active" | "Free Trial";

export type AgencyStatus = "Active" | "Suspended";

export interface Agency {
  agency_id: number;
  agency_id_label: string;
  name: string;
  location: string;
  plan: AgencyPlan;
  subscription: AgencySubscription;
  cleaners: number;
  clients: number;
  joined_date: string;
  joined_time: string;
  status: AgencyStatus;
}

export interface AgencyOwner {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role_in_agency: string;
  date_registered: string;
  account_role: string;
}

export interface AgencyBusiness {
  business_type: string;
  registration_number: string;
  operating_country: string;
  business_location: string;
  public_liability_insurance: string;
  employers_liability_insurance: string;
}

export interface AgencyDetails extends Agency {
  plan_price: string;
  next_payment: string;
  total_jobs: number;
  owner: AgencyOwner;
  business: AgencyBusiness;
}

export interface AgencyStats {
  total_agencies: number;
  total_cleaners: number;
  total_clients: number;
  active_subscriptions: number;
}

export interface AgencyFilters {
  location?: string;
  plan?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}
