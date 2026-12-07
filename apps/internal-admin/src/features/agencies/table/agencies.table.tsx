"use client";

import { DataTable } from "@/components/generics/data-table";
import { TableStatus } from "@/components/generics/table/table-status";
import { Container, Tag, TagVariant, Text } from "@resonance/ui";
import {
  AgencyIcon,
  CheckIcon,
  CloseIcon,
  EyeOnIcon,
  MoreVerticalIcon,
} from "@resonance/ui/icons";
import { ColumnDef } from "@tanstack/react-table";
import { Dropdown, MenuProps } from "antd";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import {
  Agency,
  AgencyPlan,
  AgencySubscription,
} from "../types/agency.type";

export const PLAN_TAG_VARIANT: Record<AgencyPlan, TagVariant> = {
  Starters: "purple",
  Growth: "persian-red",
  Business: "moss-green",
};

export const SUBSCRIPTION_TAG_VARIANT: Record<AgencySubscription, TagVariant> = {
  Active: "monostone",
  "Free Trial": "gray",
};

interface AgencyTableActions {
  onView: (agency: Agency) => void;
  onSuspend: (agency: Agency) => void;
  onReactivate: (agency: Agency) => void;
}

const getColumns = ({
  onView,
  onSuspend,
  onReactivate,
}: AgencyTableActions): ColumnDef<Agency>[] => [
  {
    accessorKey: "name",
    header: "Agency",
    cell: ({ row }) => (
      <Container className="flex items-center gap-2">
        <Container className="size-7 shrink-0 rounded-full bg-brand-tertiary-bg-bold flex items-center justify-center">
          <AgencyIcon size={16} className="text-brand-secondary-text-icons" />
        </Container>
        <Container className="flex flex-col">
          <Text variant="bodySmall" tone="primary">
            {row.original.name}
          </Text>
          <Text variant="bodyXSmall" tone="secondary">
            {row.original.agency_id_label}
          </Text>
        </Container>
      </Container>
    ),
  },
  {
    accessorKey: "location",
    header: "Location",
    cell: ({ row }) => <Tag label={row.original.location} variant="gray" />,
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
        <Tag
          label={row.original.subscription}
          variant={SUBSCRIPTION_TAG_VARIANT[row.original.subscription]}
        />
      </Container>
    ),
  },
  {
    accessorKey: "cleaners",
    header: "Cleaners",
    cell: ({ row }) => (
      <Text variant="bodySmall" tone="primary">
        {row.original.cleaners}
      </Text>
    ),
  },
  {
    accessorKey: "clients",
    header: "Clients",
    cell: ({ row }) => (
      <Text variant="bodySmall" tone="primary">
        {row.original.clients}
      </Text>
    ),
  },
  {
    accessorKey: "joined_date",
    header: "Date Joined",
    cell: ({ row }) => (
      <Container className="flex flex-col">
        <Text variant="bodySmall" tone="primary">
          {row.original.joined_date}
        </Text>
        <Text variant="bodyXSmall" tone="secondary">
          {row.original.joined_time}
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
      const isActive = row.original.status !== "Suspended";

      const items: MenuProps["items"] = [
        {
          key: "view",
          onClick: () => onView(row.original),
          label: (
            <Container className="flex items-center justify-between gap-8">
              <Text variant="bodyXSmall" tone="primary">
                View Agency
              </Text>
              <EyeOnIcon size={20} className="text-secondary" />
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

interface AgenciesTableProps extends Omit<AgencyTableActions, "onView"> {
  data: Agency[];
}

export const AgenciesTable = ({
  data,
  onSuspend,
  onReactivate,
}: AgenciesTableProps) => {
  const router = useRouter();

  const columns = useMemo(
    () =>
      getColumns({
        onView: (agency) => router.push(`/agencies/${agency.agency_id}`),
        onSuspend,
        onReactivate,
      }),
    [router, onSuspend, onReactivate],
  );

  return <DataTable columns={columns} data={data} />;
};
