"use client";

import { TableStatus } from "@/components/generics/table/table-status";
import { InfoBlock } from "@/features/cleaning-site/components/drawer/info-block";
import { JobTypeTag } from "@/features/job/components/job-type-tag";
import { Button, Container, SideDrawer, Text } from "@resonance/ui";
import { CloseIcon, JobIcon } from "@resonance/ui/icons";
import { getEnabledChecklist, JobTypeItem } from "../../types/job-type.type";

interface ViewJobTypeDrawerProps {
  jobType: JobTypeItem | null;
  onClose: () => void;
}

// Same layout as the View Site drawer on Cleaning Sites.
export const ViewJobTypeDrawer = ({ jobType, onClose }: ViewJobTypeDrawerProps) => {
  return (
    <SideDrawer isOpen={!!jobType} onClose={onClose} width={460}>
      <Container className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <Container
          as="button"
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg bg-muted flex items-center justify-center"
        >
          <CloseIcon size={20} className="text-primary" />
        </Container>
        <Text variant="h5" tone="primary">
          Job Type
        </Text>
      </Container>

      {jobType && (
        <Container className="flex-1 flex flex-col overflow-hidden">
          <Container className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
            <Container className="bg-brand-secondary-bg-light rounded-2xl px-4 py-6 flex flex-col items-center gap-2 text-center">
              <Container className="w-14 h-14 rounded-full bg-brand-bg-bold flex items-center justify-center">
                <JobIcon size={24} className="text-inverted" />
              </Container>
              <Text variant="h5" tone="primary">
                {jobType.name}
              </Text>
              <TableStatus status={jobType.is_active ? "active" : "suspended"} />
            </Container>

            <Text variant="bodySmall" tone="primary">
              Job Type Information
            </Text>

            <InfoBlock label="Job Type">
              <JobTypeTag label={jobType.name} emoji={jobType.icon} />
            </InfoBlock>

            <InfoBlock label="Checklist(s)">
              <Container className="flex flex-wrap gap-2 mt-1">
                {getEnabledChecklist(jobType).map((item) => (
                  <Container
                    key={item.label}
                    as="span"
                    className="bg-brand-tertiary-bg-light border border-brand-tertiary-border px-2.5 py-1 rounded-full"
                  >
                    <Text variant="bodyXSmall" tone="primary">
                      {item.label}
                    </Text>
                  </Container>
                ))}
              </Container>
            </InfoBlock>

            <InfoBlock label="Date Created">
              <Text variant="bodySmall" tone="primary">
                {jobType.date_created} • {jobType.time_created}
              </Text>
            </InfoBlock>
          </Container>

          <Container className="border-t border-border px-4 py-4">
            <Button
              type="button"
              className="w-full"
              variant="neutral"
              onClick={onClose}
            >
              OK
            </Button>
          </Container>
        </Container>
      )}
    </SideDrawer>
  );
};
