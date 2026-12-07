import { JobTypeChecklistItem, JobTypeItem } from "../types/job-type.type";

// Icons offered when adding a job type — emoji, as in the design.
export const JOB_TYPE_ICONS = [
  "🏢", "🏠", "🏥", "🏫", "🛍️", "🏭", "🏋️",
  "🍴", "🛠️", "🏚️", "🏗️", "💒", "🏛️", "🪣",
];

// Placeholder data matching the design — replace with a service and query
// hook once the API has job type endpoints.

const OFFICE_CHECKLIST: JobTypeChecklistItem[] = [
  "Clean lobby glass",
  "Vacuum hallway carpet",
  "Polish lift interior",
  "Clear out the office pantry",
  "Clean coffee stain on reception couch",
  "Clean underneath the tables",
].map((label) => ({ label, enabled: true }));

const GENERAL_CHECKLIST: JobTypeChecklistItem[] = [
  "Dust all surfaces",
  "Vacuum and mop floors",
  "Empty all bins",
  "Clean windows and mirrors",
].map((label) => ({ label, enabled: true }));

const TYPES: [string, string][] = [
  ["Office", "🏢"],
  ["Home", "🏠"],
  ["Apartment", "🏚️"],
  ["Store", "🛍️"],
  ["Shop", "🛍️"],
  ["Office Block", "🏗️"],
  ["Classroom", "🏫"],
  ["Mansion", "🏛️"],
  ["Warehouse", "🏭"],
  ["Hospital", "🏥"],
  ["Gym", "🏋️"],
  ["Restaurant", "🍴"],
];

export const PLACEHOLDER_JOB_TYPES: JobTypeItem[] = TYPES.map(
  ([name, icon], index) => ({
    job_type_id: index + 1,
    name,
    icon,
    checklist: name === "Office" ? OFFICE_CHECKLIST : GENERAL_CHECKLIST,
    date_created: "11 July 2026",
    time_created: "05:55 PM",
    is_active: name !== "Mansion",
  }),
);
