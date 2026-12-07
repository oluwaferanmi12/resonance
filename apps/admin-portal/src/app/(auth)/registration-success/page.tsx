import { RegistrationSuccessScreen } from "@/features/auth/screens/registration-success.screen";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Registration Complete | Resonance Admin Portal",
};

// The screen reads search params, which needs a Suspense boundary.
function RegistrationSuccessPage() {
  return (
    <Suspense>
      <RegistrationSuccessScreen />
    </Suspense>
  );
}

export default RegistrationSuccessPage;
