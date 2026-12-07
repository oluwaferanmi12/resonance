"use client";

import { DataTable } from "@/components/generics/data-table";
import { TableStatus } from "@/components/generics/table/table-status";
import { Container, Tag, TagVariant, Text } from "@resonance/ui";
import { AgencyIcon } from "@resonance/ui/icons";
import { ColumnDef } from "@tanstack/react-table";
import {
  SubscriptionTransaction,
  TransactionPlan,
} from "../types/transaction.type";
import { formatAmount } from "../utils/format-amount";

const PLAN_TAG_VARIANT: Record<TransactionPlan, TagVariant> = {
  Starter: "purple",
  Growth: "persian-red",
  Business: "moss-green",
};

const columns: ColumnDef<SubscriptionTransaction>[] = [
  {
    accessorKey: "agency_name",
    header: "Agency",
    cell: ({ row }) => (
      <Container className="flex items-center gap-2">
        <Container className="size-7 shrink-0 rounded-full bg-brand-tertiary-bg-bold flex items-center justify-center">
          <AgencyIcon size={16} className="text-brand-secondary-text-icons" />
        </Container>
        <Container className="flex flex-col">
          <Text variant="bodySmall" tone="primary">
            {row.original.agency_name}
          </Text>
          <Text variant="bodyXSmall" tone="secondary">
            {row.original.agency_id_label}
          </Text>
        </Container>
      </Container>
    ),
  },
  {
    accessorKey: "plan",
    header: "Plan",
    cell: ({ row }) => (
      <Container className="flex items-center gap-2">
        <Tag
          label={row.original.plan}
          variant={PLAN_TAG_VARIANT[row.original.plan]}
        />
        {row.original.is_free_trial && <Tag label="Free Trial" variant="gray" />}
      </Container>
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
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <TableStatus status={row.original.status} />,
  },
];

export const TransactionsTable = ({
  data,
}: {
  data: SubscriptionTransaction[];
}) => {
  return <DataTable columns={columns} data={data} />;
};
