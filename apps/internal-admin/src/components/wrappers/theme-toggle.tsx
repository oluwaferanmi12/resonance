import { Container } from "@resonance/ui";
import { DarkModeIcon, LightModeIcon } from "@resonance/ui/icons";

export const ThemeToggle = ({ theme }: { theme: "light" | "dark" }) => {
  const options = [
    { value: "dark", icon: DarkModeIcon },
    { value: "light", icon: LightModeIcon },
  ];

  return (
    <Container
      as="span"
      className="flex items-center p-0.5 rounded-md bg-brand-secondary-bg-bold/50"
    >
      {options.map(({ value, icon: Icon }) => (
        <Container
          key={value}
          as="span"
          className={`size-5 rounded-sm flex items-center justify-center ${theme === value ? "bg-brand-secondary-bg-bold" : ""}`}
        >
          <Icon size={14} className="text-inverted" />
        </Container>
      ))}
    </Container>
  );
};
