"use client";

import { TableFilter } from "@/components/generics/table/table-filter";
import { useSetBreadcrumb } from "@/context/use-set-breadcrumb";
import { Button, Container } from "@resonance/ui";
import { AddIcon } from "@resonance/ui/icons";
import { TeamMemberDrawer } from "../components/drawer/team-member-drawer";
import { ActivateMemberModal } from "../components/modal/activate-member-modal";
import { SuspendMemberModal } from "../components/modal/suspend-member-modal";
import { TeamMembersFilterContent } from "../components/team-members-filter-content";
import { useTeamMembersScreen } from "../hooks/useTeamMembersScreen";
import { TeamMembersTable } from "../table/team-members.table";

export const TeamMembersScreen = () => {
  useSetBreadcrumb([{ label: "Team Members", href: "/teams/team-members" }]);
  const {
    members,
    count,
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
  } = useTeamMembersScreen();

  return (
    <Container className="h-full flex flex-col pb-3">
      <TableFilter
        title="All team members"
        count={count}
        searchValue={search}
        onSearchChange={setSearch}
        onExport={handleExport}
        renderFilterContent={({ onCancel, onSave }) => (
          <TeamMembersFilterContent
            value={filters}
            onApply={setFilters}
            onCancel={onCancel}
            onSave={onSave}
          />
        )}
        extraAction={
          <Button
            leftIcon={<AddIcon className="text-inverted" size={16} />}
            onClick={() => setIsAddOpen(true)}
          >
            Add Team Member
          </Button>
        }
      />
      <Container className="flex-1 min-h-0">
        <TeamMembersTable
          data={members}
          onEdit={setEditingMember}
          onSuspend={setSuspendingMember}
          onActivate={setActivatingMember}
        />
      </Container>

      <TeamMemberDrawer
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSubmit={handleAdd}
      />
      <TeamMemberDrawer
        isOpen={!!editingMember}
        member={editingMember}
        onClose={() => setEditingMember(null)}
        onSubmit={handleEdit}
      />

      <SuspendMemberModal
        isOpen={!!suspendingMember}
        onClose={() => setSuspendingMember(null)}
        onSuspend={handleSuspend}
      />
      <ActivateMemberModal
        isOpen={!!activatingMember}
        onClose={() => setActivatingMember(null)}
        onActivate={handleActivate}
      />
    </Container>
  );
};
