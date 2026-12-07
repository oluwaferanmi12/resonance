import { TeamMember } from "../types/team-member.type";

// Placeholder data matching the design — replace with a service and query
// hook once the API has team endpoints.

export const ROLE_OPTIONS = [
  { label: "Super Admin", value: "Super Admin" },
  { label: "Admin", value: "Admin" },
  { label: "Finance", value: "Finance" },
];

const MEMBERS: { name: string; email: string; role: string }[] = [
  { name: "Micheal Angelo", email: "micheal@mail.com", role: "Super Admin" },
  { name: "Priscilla Iwalewa", email: "brooklynm@gmail.com", role: "Admin" },
  { name: "Mary Olaniyan", email: "saphiek@yandex.com", role: "Admin" },
  { name: "Margaret Obubra", email: "pantherscourt@hotmail.com", role: "Admin" },
  { name: "Grace Tukur", email: "dzvidw@outlook.com", role: "Admin" },
  { name: "Stephen Opuogbo", email: "lukew@gmail.com", role: "Finance" },
  { name: "Grace Aliyu", email: "calabarfinest@yandex.com", role: "Finance" },
  { name: "John Maduabuchi", email: "ekitifountain@gmail.com", role: "Finance" },
  { name: "Esther Amakiri", email: "rasarawamerais@gmail.com", role: "Finance" },
  { name: "Samuel Aluko", email: "yobeprice@outlook.com", role: "Finance" },
  { name: "Hannah Waribuko", email: "kwaraharmony@yandex.com", role: "Finance" },
  { name: "Daniel Okafor", email: "danielokafor@gmail.com", role: "Finance" },
];

export const PLACEHOLDER_TEAM_MEMBERS: TeamMember[] = MEMBERS.map(
  ({ name, ...member }, index) => ({
    ...member,
    first_name: name.split(" ")[0],
    last_name: name.split(" ")[1],
    member_id: index + 1,
    registered_date: "11 July 2026",
    registered_time: "05:55 PM",
    status: index === 10 ? "Suspended" : "Active",
  }),
);
