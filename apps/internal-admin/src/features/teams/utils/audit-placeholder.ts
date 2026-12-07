import { AuditFeature, AuditLogEntry } from "../types/audit.type";

// Placeholder data matching the design — replace with a service and query
// hook once the API has an audit endpoint.

const ENTRIES: [string, string, AuditFeature, string, string][] = [
  ["Micheal Angelo", "micheal@mail.com", "Agencies Management", "Suspended an Agency", "Micreed Cleaning"],
  ["Priscilla Iwalewa", "brooklynm@gmail.com", "Subscriptions Management", "Suspended a Plan", "Business"],
  ["Mary Olaniyan", "sophiak@yandex.com", "Team Management", "Added a Team Member", "Ada Lovelace"],
  ["Margaret Obubra", "portharcourt@hotmail.com", "Subscriptions Management", "Suspended a Plan", "Growth"],
  ["Grace Tukur", "davidw@outlook.com", "Agencies Management", "Suspended an Agency", "Micreed Cleaning"],
  ["Stephen Opuogbo", "lukew@gmail.com", "Agencies Management", "Reactivated an Agency", "Resonance Cleaning"],
  ["Grace Aliyu", "calabarfinest@yandex.com", "Subscriptions Management", "Reactivated a Plan", "Business"],
  ["John Maduabuchi", "ekitifountain@gmail.com", "Subscriptions Management", "Suspended a Plan", "Starter"],
  ["Esther Amakiri", "nasarawaminerals@gmail.com", "Subscriptions Management", "Suspended a Plan", "Growth"],
  ["Samuel Aluko", "yobepride@outlook.com", "Subscriptions Management", "Reactivated a Plan", "Starter"],
  ["Hannah Wariboko", "kwaraharmony@yandex.com", "Team Management", "Suspended a Team Member", "Grace Tukur"],
  ["Micheal Angelo", "micheal@mail.com", "Cleaners Management", "Approved A Cleaner", "Mary Abam"],
];

export const PLACEHOLDER_AUDIT_LOG: AuditLogEntry[] = ENTRIES.map(
  ([member_name, member_email, feature, action, target_entity], index) => ({
    log_id: index + 1,
    member_name,
    member_email,
    member_status: "Active",
    feature,
    action,
    target_entity,
    date: "11 July 2026",
    time: "05:55 PM",
  }),
);

const toOptions = (values: string[]) =>
  [...new Set(values)].map((value) => ({ label: value, value }));

export const MEMBER_OPTIONS = toOptions(
  PLACEHOLDER_AUDIT_LOG.map((entry) => entry.member_name),
);

export const FEATURE_OPTIONS = toOptions(
  PLACEHOLDER_AUDIT_LOG.map((entry) => entry.feature),
);

export const ACTION_OPTIONS = toOptions(
  PLACEHOLDER_AUDIT_LOG.map((entry) => entry.action),
);
