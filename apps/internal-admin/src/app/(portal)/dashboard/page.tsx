import { DashboardScreen } from "@/features/dashboard/screens/dashboard.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | Resonance Internal Admin",
};

function Dashboard() {
  return <DashboardScreen />;
}

export default Dashboard;
