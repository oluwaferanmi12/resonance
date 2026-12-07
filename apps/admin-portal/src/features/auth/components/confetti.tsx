import { Container } from "@resonance/ui";

const CONFETTI_PIECES = [
  "top-0 left-6 bg-warning-bg-bold rotate-12",
  "top-4 left-24 bg-moss-green-bg-bold -rotate-12",
  "top-2 left-44 bg-pink-bg-bold rotate-45",
  "top-10 left-64 bg-blue-bg-bold -rotate-6",
  "top-0 right-20 bg-purple-bg-bold rotate-12",
  "top-14 right-4 bg-persian-red-bg-bold -rotate-12",
  "top-24 left-2 bg-blue-bg-bold rotate-6",
  "top-28 left-36 bg-yinmn-blue-bg-bold -rotate-45",
  "top-20 right-40 bg-pink-bg-bold rotate-12",
  "top-32 right-10 bg-moss-green-bg-bold rotate-45",
];

// The confetti from the reset-success screen, shared with the registration
// confirmation. Place inside a `relative` container.
export const Confetti = () => (
  <>
    {CONFETTI_PIECES.map((piece, index) => (
      <Container
        key={index}
        className={`absolute size-2.5 rounded-xs ${piece}`}
      />
    ))}
  </>
);
