import { ChoosePlanScreen } from "@/features/auth/screens/choose-plan.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Choose a Plan | Resonance Admin Portal",
};

function ChoosePlanPage() {
  return <ChoosePlanScreen />;
}

export default ChoosePlanPage;
