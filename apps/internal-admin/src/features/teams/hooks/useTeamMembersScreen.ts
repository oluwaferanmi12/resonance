import { useToast } from "@/shared/toast";
import { downloadCsv } from "@/shared/utils/download-csv";
import { useMemo, useState } from "react";
import {
  getFullName,
  TeamMember,
  TeamMemberFilters,
  TeamMemberFormValues,
  TeamMemberStatus,
} from "../types/team-member.type";
import { PLACEHOLDER_TEAM_MEMBERS } from "../utils/team-members-placeholder";

const CSV_HEADERS = ["Team Member", "Email", "Role", "Date Registered", "Status"];

const toCsv = (members: TeamMember[]) =>
  [
    CSV_HEADERS,
    ...members.map((member) => [
      getFullName(member),
      member.email,
      member.role,
      `${member.registered_date} ${member.registered_time}`,
      member.status,
    ]),
  ]
    .map((row) => row.map((value) => `"${value}"`).join(","))
    .join("\n");

const isWithinDates = (member: TeamMember, filters: TeamMemberFilters) => {
  const registered = new Date(member.registered_date).getTime();
  const from = filters.dateFrom
    ? new Date(`${filters.dateFrom}T00:00:00`).getTime()
    : -Infinity;
  const to = filters.dateTo
    ? new Date(`${filters.dateTo}T23:59:59`).getTime()
    : Infinity;

  return registered >= from && registered <= to;
};

export const useTeamMembersScreen = () => {
  const { addToast } = useToast();

  // Held in state so suspend/activate can update the placeholder rows —
  // these become mutations and a list refetch once the API has team
  // endpoints.
  const [allMembers, setAllMembers] = useState(PLACEHOLDER_TEAM_MEMBERS);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<TeamMemberFilters>({});
  const [suspendingMember, setSuspendingMember] = useState<TeamMember | null>(
    null,
  );
  const [activatingMember, setActivatingMember] = useState<TeamMember | null>(
    null,
  );
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

  const members = useMemo(() => {
    const query = search.trim().toLowerCase();

    return allMembers.filter(
      (member) =>
        (!query ||
          getFullName(member).toLowerCase().includes(query) ||
          member.email.toLowerCase().includes(query)) &&
        (!filters.status || member.status === filters.status) &&
        isWithinDates(member, filters),
    );
  }, [allMembers, search, filters]);

  const updateStatus = (memberId: number, status: TeamMemberStatus) => {
    setAllMembers((prev) =>
      prev.map((member) =>
        member.member_id === memberId ? { ...member, status } : member,
      ),
    );
  };

  const handleSuspend = () => {
    if (!suspendingMember) return;
    updateStatus(suspendingMember.member_id, "Suspended");
    addToast({
      variant: "success",
      title: "Team member suspended",
      description: `${getFullName(suspendingMember)} has been suspended.`,
    });
    setSuspendingMember(null);
  };

  const handleActivate = () => {
    if (!activatingMember) return;
    updateStatus(activatingMember.member_id, "Active");
    addToast({
      variant: "success",
      title: "Team member activated",
      description: `${getFullName(activatingMember)} has been activated.`,
    });
    setActivatingMember(null);
  };

  const handleAdd = (values: TeamMemberFormValues) => {
    const now = new Date();
    setAllMembers((prev) => [
      {
        ...values,
        member_id: Math.max(0, ...prev.map((m) => m.member_id)) + 1,
        registered_date: now.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        registered_time: now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: "Active",
      },
      ...prev,
    ]);
    addToast({
      variant: "success",
      title: "Team member added",
      description: `${getFullName(values)} has been added to the team.`,
    });
    setIsAddOpen(false);
  };

  const handleEdit = (values: TeamMemberFormValues) => {
    if (!editingMember) return;
    setAllMembers((prev) =>
      prev.map((member) =>
        member.member_id === editingMember.member_id
          ? { ...member, ...values }
          : member,
      ),
    );
    addToast({
      variant: "success",
      title: "Team member updated",
      description: `${getFullName(values)} was updated successfully.`,
    });
    setEditingMember(null);
  };

  const handleExport = () => {
    downloadCsv(toCsv(members), "team-members.csv");
  };

  return {
    members,
    count: members.length,
    search,
    setSearch,
    filters,
    setFilters,
    suspendingMember,
    setSuspendingMember,
    activatingMember,
    setActivatingMember,
    handleSuspend,
    handleActivate,
    isAddOpen,
    setIsAddOpen,
    editingMember,
    setEditingMember,
    handleAdd,
    handleEdit,
    handleExport,
  };
};
