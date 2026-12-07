// NOTE: provisional — the API has no audit endpoint yet, so this shape
// comes from the design and needs confirming once it exists.

import { TeamMemberStatus } from "./team-member.type";

export type AuditFeature =
  | "Agencies Management"
  | "Subscriptions Management"
  | "Team Management"
  | "Cleaners Management";

export interface AuditLogEntry {
  log_id: number;
  member_name: string;
  member_email: string;
  member_status: TeamMemberStatus;
  feature: AuditFeature;
  action: string;
  target_entity: string;
  date: string;
  time: string;
}

export interface AuditFilters {
  member?: string;
  feature?: string;
  action?: string;
  dateFrom?: string;
  dateTo?: string;
}
