"use client";

import { DataTable } from "@/components/generics/data-table";
import { TableStatus } from "@/components/generics/table/table-status";
import { Container, Tag, Text } from "@resonance/ui";
import {
  CheckIcon,
  CloseIcon,
  EditIcon,
  MoreVerticalIcon,
} from "@resonance/ui/icons";
import { ColumnDef } from "@tanstack/react-table";
import { Dropdown, MenuProps } from "antd";
import { useMemo } from "react";
import { getFullName, TeamMember } from "../types/team-member.type";

interface TeamMemberTableActions {
  onEdit: (member: TeamMember) => void;
  onSuspend: (member: TeamMember) => void;
  onActivate: (member: TeamMember) => void;
}

const getColumns = ({
  onEdit,
  onSuspend,
  onActivate,
}: TeamMemberTableActions): ColumnDef<TeamMember>[] => [
  {
    accessorKey: "name",
    header: "Team Member",
    cell: ({ row }) => (
      <Container className="flex flex-col">
        <Text variant="bodySmall" tone="primary">
          {getFullName(row.original)}
        </Text>
        <Text variant="bodyXSmall" tone="secondary">
          {row.original.email}
        </Text>
      </Container>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => <Tag label={row.original.role} variant="gray" />,
  },
  {
    accessorKey: "registered_date",
    header: "Date Registered",
    cell: ({ row }) => (
      <Container className="flex flex-col">
        <Text variant="bodySmall" tone="primary">
          {row.original.registered_date}
        </Text>
        <Text variant="bodyXSmall" tone="secondary">
          {row.original.registered_time}
        </Text>
      </Container>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <TableStatus status={row.original.status} />,
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const isActive = row.original.status === "Active";

      const items: MenuProps["items"] = [
        {
          key: "edit",
          onClick: () => onEdit(row.original),
          label: (
            <Container className="flex items-center justify-between gap-8">
              <Text variant="bodyXSmall" tone="primary">
                Edit Member
              </Text>
              <EditIcon size={20} className="text-secondary" />
            </Container>
          ),
        },
        isActive
          ? {
              key: "suspend",
              onClick: () => onSuspend(row.original),
              label: (
                <Container className="flex items-center justify-between gap-8">
                  <Text variant="bodyXSmall" tone="primary">
                    Suspend
                  </Text>
                  <CloseIcon size={20} className="text-danger-text-icons" />
                </Container>
              ),
            }
          : {
              key: "activate",
              onClick: () => onActivate(row.original),
              label: (
                <Container className="flex items-center justify-between gap-8">
                  <Text variant="bodyXSmall" tone="primary">
                    Activate
                  </Text>
                  <CheckIcon
                    size={20}
                    className="text-brand-secondary-text-icons"
                  />
                </Container>
              ),
            },
      ];

      return (
        <Dropdown
          trigger={["click"]}
          placement="bottomRight"
          menu={{
            items,
            className:
              "!p-0 !bg-surface !rounded-xl border border-border !shadow-lg overflow-hidden divide-y divide-border min-w-[143px]",
          }}
          classNames={{
            root: "!p-0",
            item: "!mx-0 !my-0 !rounded-none !px-4 !py-3",
          }}
        >
          <Container as="button" type="button" className="p-1">
            <MoreVerticalIcon size={20} className="text-primary" />
          </Container>
        </Dropdown>
      );
    },
  },
];

interface TeamMembersTableProps extends TeamMemberTableActions {
  data: TeamMember[];
}

export const TeamMembersTable = ({
  data,
  onEdit,
  onSuspend,
  onActivate,
}: TeamMembersTableProps) => {
  const columns = useMemo(
    () => getColumns({ onEdit, onSuspend, onActivate }),
    [onEdit, onSuspend, onActivate],
  );

  return <DataTable columns={columns} data={data} />;
};
