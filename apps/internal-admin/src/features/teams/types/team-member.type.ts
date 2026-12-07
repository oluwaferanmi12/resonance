// NOTE: provisional — the API has no team endpoints yet, so this shape
// comes from the design and needs confirming once they exist.

export type TeamMemberStatus = "Active" | "Suspended";

export interface TeamMember {
  member_id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  registered_date: string;
  registered_time: string;
  status: TeamMemberStatus;
}

export type TeamMemberFormValues = Pick<
  TeamMember,
  "first_name" | "last_name" | "email" | "role" | "status"
>;

export const getFullName = (member: Pick<TeamMember, "first_name" | "last_name">) =>
  `${member.first_name} ${member.last_name}`;

export interface TeamMemberFilters {
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}
