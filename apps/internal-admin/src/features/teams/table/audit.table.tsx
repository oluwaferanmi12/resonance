"use client";

import { DataTable } from "@/components/generics/data-table";
import { Container, Tag, TagVariant, Text } from "@resonance/ui";
import { EyeOnIcon, MoreVerticalIcon } from "@resonance/ui/icons";
import { ColumnDef } from "@tanstack/react-table";
import { Dropdown } from "antd";
import { useMemo } from "react";
import { AuditFeature, AuditLogEntry } from "../types/audit.type";

const FEATURE_TAG_VARIANT: Record<AuditFeature, TagVariant> = {
  "Agencies Management": "indigo",
  "Subscriptions Management": "persian-red",
  "Team Management": "blue",
  "Cleaners Management": "moss-green",
};

const getColumns = (
  onView: (entry: AuditLogEntry) => void,
): ColumnDef<AuditLogEntry>[] => [
  {
    accessorKey: "member_name",
    header: "Team Member",
    cell: ({ row }) => (
      <Container className="flex flex-col">
        <Text variant="bodySmall" tone="primary">
          {row.original.member_name}
        </Text>
        <Text variant="bodyXSmall" tone="secondary">
          {row.original.member_email}
        </Text>
      </Container>
    ),
  },
  {
    accessorKey: "feature",
    header: "Feature Engaged",
    cell: ({ row }) => (
      <Tag
        label={row.original.feature}
        variant={FEATURE_TAG_VARIANT[row.original.feature]}
      />
    ),
  },
  {
    accessorKey: "action",
    header: "Action",
    cell: ({ row }) => <Tag label={row.original.action} variant="gray" />,
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => (
      <Container className="flex flex-col">
        <Text variant="bodySmall" tone="primary">
          {row.original.date}
        </Text>
        <Text variant="bodyXSmall" tone="secondary">
          {row.original.time}
        </Text>
      </Container>
    ),
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <Dropdown
        trigger={["click"]}
        placement="bottomRight"
        menu={{
          items: [
            {
              key: "view",
              onClick: () => onView(row.original),
              label: (
                <Container className="flex items-center justify-between gap-8">
                  <Text variant="bodyXSmall" tone="primary">
                    View Action
                  </Text>
                  <EyeOnIcon size={20} className="text-secondary" />
                </Container>
              ),
            },
          ],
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
    ),
  },
];

interface AuditTableProps {
  data: AuditLogEntry[];
  onView: (entry: AuditLogEntry) => void;
}

export const AuditTable = ({ data, onView }: AuditTableProps) => {
  const columns = useMemo(() => getColumns(onView), [onView]);

  return <DataTable columns={columns} data={data} />;
};
