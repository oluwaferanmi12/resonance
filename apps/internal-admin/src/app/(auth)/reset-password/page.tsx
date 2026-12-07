import { ResetPasswordScreen } from "@/features/auth/screens/reset-password.screen";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Reset Password | Resonance Internal Admin",
};

// The screen reads the reset token with useSearchParams, which needs a
// Suspense boundary for this page to prerender at build time.
function ResetPassword() {
  return (
    <Suspense>
      <ResetPasswordScreen />
    </Suspense>
  );
}

export default ResetPassword;
