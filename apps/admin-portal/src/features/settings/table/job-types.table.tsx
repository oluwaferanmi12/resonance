"use client";

import { DataTable } from "@/components/generics/data-table";
import { TableStatus } from "@/components/generics/table/table-status";
import { JobTypeTag } from "@/features/job/components/job-type-tag";
import { Container, Text } from "@resonance/ui";
import {
  CheckIcon,
  CloseIcon,
  EditIcon,
  EyeOnIcon,
  MoreVerticalIcon,
} from "@resonance/ui/icons";
import { ColumnDef } from "@tanstack/react-table";
import { Dropdown, MenuProps } from "antd";
import { getEnabledChecklist, JobTypeItem } from "../types/job-type.type";

interface JobTypeActions {
  onView?: (jobType: JobTypeItem) => void;
  onEdit?: (jobType: JobTypeItem) => void;
  onToggleStatus?: (jobType: JobTypeItem) => void;
}

const getColumns = ({
  onView,
  onEdit,
  onToggleStatus,
}: JobTypeActions): ColumnDef<JobTypeItem>[] => [
  {
    accessorKey: "name",
    header: "Type",
    cell: ({ row }) => (
      <JobTypeTag label={row.original.name} emoji={row.original.icon} />
    ),
  },
  {
    id: "checklist",
    header: "Checklist",
    cell: ({ row }) => (
      <Text variant="bodySmall" tone="primary">
        {String(getEnabledChecklist(row.original).length).padStart(2, "0")}
      </Text>
    ),
  },
  {
    accessorKey: "date_created",
    header: "Date Created",
    cell: ({ row }) => (
      <Container className="flex flex-col gap-0.5">
        <Text variant="bodySmall" tone="primary">
          {row.original.date_created}
        </Text>
        <Text variant="bodyXSmall" tone="secondary">
          {row.original.time_created}
        </Text>
      </Container>
    ),
  },
  {
    accessorKey: "is_active",
    header: "Status",
    cell: ({ row }) => (
      <TableStatus status={row.original.is_active ? "active" : "suspended"} />
    ),
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const isActive = row.original.is_active;

      // Same menu styling as the cleaning sites table.
      const items: MenuProps["items"] = [
        {
          key: "view",
          onClick: () => onView?.(row.original),
          label: (
            <Container className="flex items-center justify-between gap-8">
              <Text variant="bodyXSmall" tone="primary">
                View
              </Text>
              <EyeOnIcon size={20} className="text-secondary" />
            </Container>
          ),
        },
        {
          key: "edit",
          onClick: () => onEdit?.(row.original),
          label: (
            <Container className="flex items-center justify-between gap-8">
              <Text variant="bodyXSmall" tone="primary">
                Edit Job Type
              </Text>
              <EditIcon size={20} className="text-secondary" />
            </Container>
          ),
        },
        isActive
          ? {
              key: "suspend",
              onClick: () => onToggleStatus?.(row.original),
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
              onClick: () => onToggleStatus?.(row.original),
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

interface JobTypesTableProps extends JobTypeActions {
  data: JobTypeItem[];
  isLoading?: boolean;
}

export const JobTypesTable = ({
  data,
  isLoading,
  ...actions
}: JobTypesTableProps) => {
  return (
    <DataTable
      columns={getColumns(actions)}
      data={data}
      emptyTitle={isLoading ? "Loading job types…" : "No records found"}
    />
  );
};
