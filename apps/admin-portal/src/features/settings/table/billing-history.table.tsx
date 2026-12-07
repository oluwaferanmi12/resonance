"use client";

import { DataTable } from "@/components/generics/data-table";
import { TableStatus } from "@/components/generics/table/table-status";
import { Container, Text } from "@resonance/ui";
import { EyeOnIcon, MoreVerticalIcon } from "@resonance/ui/icons";
import { ColumnDef } from "@tanstack/react-table";
import { Dropdown, MenuProps } from "antd";
import { PlanTags } from "../components/plan-tags";
import { BillingHistoryItem } from "../types/billing.type";
import { formatPounds } from "../utils/billing-placeholder";

const getColumns = (
  onView?: (item: BillingHistoryItem) => void,
): ColumnDef<BillingHistoryItem>[] => [
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => (
      <Container className="flex flex-col gap-0.5">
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
    accessorKey: "invoice",
    header: "Invoice",
    cell: ({ row }) => (
      <Text variant="bodySmall" tone="primary">
        {row.original.invoice}
      </Text>
    ),
  },
  {
    accessorKey: "plan",
    header: "Plan",
    cell: ({ row }) => (
      <PlanTags plan={row.original.plan} isTrial={row.original.is_trial} />
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => (
      <Text variant="bodySmall" tone="primary">
        {formatPounds(row.original.amount)}
      </Text>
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
      // Same menu styling as the other tables in the portal.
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

interface BillingHistoryTableProps {
  data: BillingHistoryItem[];
  isLoading?: boolean;
  onView?: (item: BillingHistoryItem) => void;
}

export const BillingHistoryTable = ({
  data,
  isLoading,
  onView,
}: BillingHistoryTableProps) => {
  return (
    <DataTable
      columns={getColumns(onView)}
      data={data}
      emptyTitle={isLoading ? "Loading billing history…" : "No records found"}
    />
  );
};
