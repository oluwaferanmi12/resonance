"use client";

import { DataTable } from "@/components/generics/data-table";
import { TableStatus } from "@/components/generics/table/table-status";
import { Container, Tag, Text } from "@resonance/ui";
import { CheckIcon, CloseIcon, MoreVerticalIcon } from "@resonance/ui/icons";
import { ColumnDef } from "@tanstack/react-table";
import { Dropdown, MenuProps } from "antd";
import { useMemo } from "react";
import { SubscriptionPlan } from "../types/subscription.type";
import { formatAmount } from "../utils/format-amount";

interface SubscriptionPlanTableActions {
  onSuspend: (plan: SubscriptionPlan) => void;
  onReactivate: (plan: SubscriptionPlan) => void;
}

const getColumns = ({
  onSuspend,
  onReactivate,
}: SubscriptionPlanTableActions): ColumnDef<SubscriptionPlan>[] => [
  {
    accessorKey: "name",
    header: "Plan Name",
    cell: ({ row }) => (
      <Text variant="bodySmall" tone="primary">
        {row.original.name}
      </Text>
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => (
      <Text variant="bodySmall" tone="primary">
        {formatAmount(row.original.amount)}
      </Text>
    ),
  },
  {
    accessorKey: "subscribers",
    header: "No of Subscribers",
    cell: ({ row }) => (
      <Text variant="bodySmall" tone="primary">
        {row.original.subscribers.toLocaleString()}
      </Text>
    ),
  },
  {
    accessorKey: "occurence",
    header: "Occurrence",
    cell: ({ row }) => <Tag label={row.original.occurence} variant="gray" />,
  },
  {
    accessorKey: "is_active",
    header: "Status",
    cell: ({ row }) => (
      <TableStatus status={row.original.is_active ? "Active" : "Suspended"} />
    ),
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const items: MenuProps["items"] = [
        row.original.is_active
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
              key: "reactivate",
              onClick: () => onReactivate(row.original),
              label: (
                <Container className="flex items-center justify-between gap-8">
                  <Text variant="bodyXSmall" tone="primary">
                    Reactivate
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

interface SubscriptionPlansTableProps extends SubscriptionPlanTableActions {
  data: SubscriptionPlan[];
  isLoading?: boolean;
  isError?: boolean;
}

export const SubscriptionPlansTable = ({
  data,
  isLoading,
  isError,
  onSuspend,
  onReactivate,
}: SubscriptionPlansTableProps) => {
  const columns = useMemo(
    () => getColumns({ onSuspend, onReactivate }),
    [onSuspend, onReactivate],
  );

  return (
    <DataTable
      columns={columns}
      data={data}
      emptyTitle={
        isLoading
          ? "Loading plans…"
          : isError
            ? "Could not load plans"
            : "No records found"
      }
    />
  );
};
