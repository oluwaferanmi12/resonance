import { SetupAgencyScreen } from "@/features/auth/screens/setup-agency.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Set Up Agency | Resonance Admin Portal",
};

function SetupAgencyPage() {
  return <SetupAgencyScreen />;
}

export default SetupAgencyPage;
