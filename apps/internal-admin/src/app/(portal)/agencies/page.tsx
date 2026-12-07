import { AgenciesScreen } from "@/features/agencies/screens/agencies.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agencies | Resonance Internal Admin",
};

function Agencies() {
  return <AgenciesScreen />;
}

export default Agencies;
