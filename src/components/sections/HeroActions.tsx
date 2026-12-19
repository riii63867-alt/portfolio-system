"use client";

import { Button } from "@/components/Button";

// Button renders a <button>, so anchor jumps are done here instead of nesting a link inside it.
function jumpTo(hash: string) {
  window.location.hash = hash;
}

// Hover and keyboard focus of the hero buttons; the primary pair is also used by the
// contact form's submit button. `!` wins over the Button variant's own hover colors.
// The 1px border plus ring-2 (a box-shadow) gives a 3px edge without changing the button size;
// the shape is a skew transform, so the ring follows the parallelogram.
// `transition` (not transition-colors) also animates the ring's box-shadow.
export const motion = "transition! duration-200 motion-reduce:transition-none!";
// shadow-glow adds a soft halo; Tailwind stacks it with the ring.
export const primaryHover =
  "hover:bg-accent-alt! hover:border-accent! hover:text-canvas! hover:ring-2 hover:ring-accent " +
  "hover:shadow-glow hover:shadow-accent/50 " +
  "focus-visible:bg-accent-alt! focus-visible:border-accent! focus-visible:text-canvas! " +
  "focus-visible:ring-2 focus-visible:ring-accent " +
  "focus-visible:shadow-glow focus-visible:shadow-accent/50";
const secondaryHover =
  "hover:border-accent-alt! hover:text-accent! hover:ring-2 hover:ring-accent-alt " +
  "hover:shadow-glow hover:shadow-accent-alt/50 " +
  "focus-visible:border-accent-alt! focus-visible:text-accent! " +
  "focus-visible:ring-2 focus-visible:ring-accent-alt " +
  "focus-visible:shadow-glow focus-visible:shadow-accent-alt/50";

/** Дві кнопки героя: перша веде до контактів, друга до робіт. */
export function HeroActions() {
  return (
    <div data-intro="actions" className="flex flex-col gap-4 md:flex-row md:flex-wrap">
      <Button
        className={`mx-2 md:mx-0 ${motion} ${primaryHover}`}
        onClick={() => jumpTo("#contacts")}
      >
        Написати мені
      </Button>
      <Button
        variant="secondary"
        className={`mx-2 md:mx-0 ${motion} ${secondaryHover}`}
        onClick={() => jumpTo("#cases")}
      >
        Дивитися роботи
      </Button>
    </div>
  );
}
