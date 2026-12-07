// NOTE: provisional — there's no job types endpoint yet, so this shape comes
// from the design and needs confirming once it exists.

export interface JobTypeChecklistItem {
  label: string;
  // Unticked items stay on the job type but aren't part of its checklist.
  enabled: boolean;
}

export interface JobTypeItem {
  job_type_id: number;
  name: string;
  icon: string;
  checklist: JobTypeChecklistItem[];
  date_created: string;
  time_created: string;
  is_active: boolean;
}

export type JobTypeFormValues = Pick<
  JobTypeItem,
  "name" | "icon" | "checklist" | "is_active"
>;

export const getEnabledChecklist = (jobType: Pick<JobTypeItem, "checklist">) =>
  jobType.checklist.filter((item) => item.enabled);
