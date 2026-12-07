import { RegisterScreen } from "@/features/auth/screens/register.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register | Resonance Admin Portal",
};

function RegisterPage() {
  return <RegisterScreen />;
}

export default RegisterPage;
