"use client";

import { TableFilter } from "@/components/generics/table/table-filter";
import { Button, Container } from "@resonance/ui";
import { AddIcon } from "@resonance/ui/icons";
import { useJobTypesTab } from "../hooks/useJobTypesTab";
import { JobTypesTable } from "../table/job-types.table";
import { JobTypeFormDrawer } from "./drawer/job-type-form-drawer";
import { ViewJobTypeDrawer } from "./drawer/view-job-type-drawer";
import { JobTypeFilterContent } from "./job-type-filter-content";

export const JobTypesTab = () => {
  const {
    jobTypes,
    count,
    isLoading,
    viewingJobType,
    openViewJobType,
    closeViewJobType,
    isFormOpen,
    editingJobType,
    openAddJobType,
    openEditJobType,
    closeForm,
    handleSaveJobType,
    handleToggleStatus,
  } = useJobTypesTab();

  return (
    <Container className="flex-1 min-h-0 flex flex-col">
      <TableFilter
        title="All jobs type"
        count={count}
        renderFilterContent={({ onCancel, onSave }) => (
          <JobTypeFilterContent onCancel={onCancel} onSave={onSave} />
        )}
        extraAction={
          <Button
            leftIcon={<AddIcon className="text-inverted" size={16} />}
            onClick={openAddJobType}
          >
            Add Job Type
          </Button>
        }
      />
      <Container className="flex-1 min-h-0">
        <JobTypesTable
          data={jobTypes}
          isLoading={isLoading}
          onView={openViewJobType}
          onEdit={openEditJobType}
          onToggleStatus={handleToggleStatus}
        />
      </Container>

      <JobTypeFormDrawer
        isOpen={isFormOpen}
        jobType={editingJobType}
        onClose={closeForm}
        onSave={handleSaveJobType}
      />
      <ViewJobTypeDrawer jobType={viewingJobType} onClose={closeViewJobType} />
    </Container>
  );
};
