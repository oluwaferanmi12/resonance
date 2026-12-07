import { VerifyEmailScreen } from "@/features/auth/screens/verify-email.screen";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Verify Email | Resonance Admin Portal",
};

// The screen reads search params, which needs a Suspense boundary.
function VerifyEmailPage() {
  return (
    <Suspense>
      <VerifyEmailScreen />
    </Suspense>
  );
}

export default VerifyEmailPage;
