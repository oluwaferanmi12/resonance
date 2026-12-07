import { SettingsScreen } from "@/features/settings/screens/settings.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings | Resonance Admin Portal",
};

function Settings() {
  return <SettingsScreen />;
}

export default Settings;
