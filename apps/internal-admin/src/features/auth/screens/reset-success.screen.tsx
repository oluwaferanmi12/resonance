"use client";

import { Button, Container, Text } from "@resonance/ui";
import { NextIcon, SuccessIcon } from "@resonance/ui/icons";
import { useRouter } from "next/navigation";

const confettiPieces = [
  { left: "2%", top: "26%", className: "bg-brand-secondary-bg-bold rotate-12" },
  { left: "6%", top: "52%", className: "bg-blue-bg-bold rotate-45" },
  { left: "8%", top: "20%", className: "bg-brand-tertiary-bg-bold -rotate-45" },
  { left: "11%", top: "78%", className: "bg-pink-bg-bold rotate-12" },
  { left: "14%", top: "42%", className: "bg-brand-secondary-bg-bold -rotate-12" },
  { left: "18%", top: "60%", className: "bg-pink-bg-bold rotate-45" },
  { left: "20%", top: "86%", className: "bg-blue-bg-bold -rotate-12" },
  { left: "23%", top: "4%", className: "bg-pink-bg-bold rotate-12" },
  { left: "27%", top: "16%", className: "bg-brand-tertiary-bg-bold -rotate-12" },
  { left: "30%", top: "34%", className: "bg-brand-secondary-bg-bold rotate-45" },
  { left: "33%", top: "48%", className: "bg-pink-bg-bold -rotate-12" },
  { left: "36%", top: "2%", className: "bg-blue-bg-bold rotate-6" },
  { left: "39%", top: "62%", className: "bg-purple-bg-bold rotate-12" },
  { left: "42%", top: "26%", className: "bg-brand-tertiary-bg-bold -rotate-45" },
  { left: "45%", top: "44%", className: "bg-pink-bg-bold rotate-45" },
  { left: "47%", top: "8%", className: "bg-purple-bg-bold -rotate-12" },
  { left: "51%", top: "0%", className: "bg-pink-bg-bold rotate-12" },
  { left: "54%", top: "30%", className: "bg-brand-secondary-bg-bold -rotate-6" },
  { left: "57%", top: "14%", className: "bg-brand-tertiary-bg-bold rotate-12" },
  { left: "60%", top: "46%", className: "bg-blue-bg-bold -rotate-45" },
  { left: "63%", top: "10%", className: "bg-pink-bg-bold rotate-45" },
  { left: "67%", top: "4%", className: "bg-purple-bg-bold rotate-12" },
  { left: "70%", top: "58%", className: "bg-pink-bg-bold -rotate-12" },
  { left: "73%", top: "28%", className: "bg-brand-tertiary-bg-bold rotate-6" },
  { left: "76%", top: "62%", className: "bg-brand-secondary-bg-bold rotate-45" },
  { left: "79%", top: "84%", className: "bg-pink-bg-bold -rotate-12" },
  { left: "83%", top: "14%", className: "bg-blue-bg-bold rotate-12" },
  { left: "86%", top: "44%", className: "bg-pink-bg-bold -rotate-45" },
  { left: "88%", top: "66%", className: "bg-purple-bg-bold rotate-12" },
  { left: "92%", top: "32%", className: "bg-pink-bg-bold rotate-45" },
  { left: "95%", top: "70%", className: "bg-brand-secondary-bg-bold -rotate-12" },
  { left: "98%", top: "18%", className: "bg-pink-bg-bold rotate-12" },
];

export const ResetSuccessScreen = () => {
  const router = useRouter();

  return (
    <Container className="relative flex items-center justify-center flex-col">
      {/* Starts at the top of the page, above the logo, and runs wider than
          the form column; the auth layout clips it on narrow screens. */}
      <Container className="pointer-events-none absolute -top-22 left-1/2 -translate-x-1/2 w-135 h-46">
        {confettiPieces.map((piece, index) => (
          <Container
            key={index}
            className={`absolute w-2.5 h-2 rounded-xs ${piece.className}`}
            style={{ left: piece.left, top: piece.top }}
          />
        ))}
      </Container>

      <SuccessIcon size={80} className="relative text-success-text-icons" />

      <Container className="mt-8 text-center">
        <Text variant="h4" tone="primary">
          Password reset successfully
        </Text>
        <Text
          variant="bodySmall"
          tone="secondary"
          className="mt-2 mx-auto w-4/5 text-center"
        >
          Your account has been setup with your new password, proceed to
          login
        </Text>
      </Container>

      <Container className="w-full mt-5">
        <Button
          rightIcon={<NextIcon />}
          variant="primary"
          className="w-full"
          onClick={() => router.push("/login")}
        >
          Log In
        </Button>
      </Container>
    </Container>
  );
};
