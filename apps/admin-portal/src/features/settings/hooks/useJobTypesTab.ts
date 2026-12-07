import { useToast } from "@/shared/toast";
import { useState } from "react";
import { JobTypeFormValues, JobTypeItem } from "../types/job-type.type";
import { PLACEHOLDER_JOB_TYPES } from "../utils/job-types-placeholder";

const formatNow = () => {
  const now = new Date();
  return {
    date_created: now.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }),
    time_created: now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
};

export const useJobTypesTab = () => {
  const { addToast } = useToast();
  // Held locally until there are job type endpoints, so changes show
  // straight away.
  const [jobTypes, setJobTypes] = useState<JobTypeItem[]>(
    PLACEHOLDER_JOB_TYPES,
  );
  const [viewingJobType, setViewingJobType] = useState<JobTypeItem | null>(
    null,
  );
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingJobType, setEditingJobType] = useState<JobTypeItem | null>(
    null,
  );

  const openAddJobType = () => {
    setEditingJobType(null);
    setIsFormOpen(true);
  };

  const openEditJobType = (jobType: JobTypeItem) => {
    setEditingJobType(jobType);
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const handleSaveJobType = (values: JobTypeFormValues) => {
    if (editingJobType) {
      setJobTypes((prev) =>
        prev.map((item) =>
          item.job_type_id === editingJobType.job_type_id
            ? { ...item, ...values }
            : item,
        ),
      );
    } else {
      setJobTypes((prev) => [
        {
          job_type_id: Math.max(0, ...prev.map((item) => item.job_type_id)) + 1,
          ...values,
          ...formatNow(),
        },
        ...prev,
      ]);
    }
    addToast({
      variant: "success",
      title: editingJobType ? "Job type updated" : "Job type added",
      description: `${values.name} has been ${editingJobType ? "updated" : "added"}.`,
    });
    closeForm();
  };

  const handleToggleStatus = (jobType: JobTypeItem) => {
    const nextActive = !jobType.is_active;
    setJobTypes((prev) =>
      prev.map((item) =>
        item.job_type_id === jobType.job_type_id
          ? { ...item, is_active: nextActive }
          : item,
      ),
    );
    addToast({
      variant: "success",
      title: nextActive ? "Job type activated" : "Job type suspended",
      description: `${jobType.name} has been ${nextActive ? "activated" : "suspended"}.`,
    });
  };

  return {
    jobTypes,
    count: jobTypes.length,
    isLoading: false,
    viewingJobType,
    openViewJobType: setViewingJobType,
    closeViewJobType: () => setViewingJobType(null),
    isFormOpen,
    editingJobType,
    openAddJobType,
    openEditJobType,
    closeForm,
    handleSaveJobType,
    handleToggleStatus,
  };
};
