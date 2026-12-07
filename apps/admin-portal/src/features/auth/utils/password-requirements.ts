// Same rules as the other portals' password pills.
export const PASSWORD_REQUIREMENTS = [
  { label: "Uppercase", regex: /[A-Z]/ },
  { label: "Lowercase", regex: /[a-z]/ },
  { label: "Number", regex: /\d/ },
  { label: "Special character", regex: /[!@#$%^&*(),.?":{}|<>]/ },
  { label: "6 characters", regex: /.{6,}/ },
];
