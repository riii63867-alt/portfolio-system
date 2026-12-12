import { readFileSync } from "node:fs";
import path from "node:path";

// The SVG is inlined (not <img>) so its own CSS animation and mask work.
// Colors stay inside the image file; only root attributes for fitting are added here.
const svg = readFileSync(
  path.join(process.cwd(), "public", "hero-circuit.svg"),
  "utf8",
).replace(
  "<svg ",
  '<svg preserveAspectRatio="xMaxYMid slice" focusable="false" width="100%" height="100%" ',
);

/**
 * Декор героя: схема плати з public/hero-circuit.svg. Лежить за текстом,
 * не ловить натискань і прихована від читачів екрана. До 768 px зверху ще накладка
 * кольору фону, щоб схема не заважала читати.
 */
export function HeroCircuit() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full opacity-40 md:w-12/25 md:opacity-30 lg:opacity-60 xl:opacity-100"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {/* Narrow screens only: 80% under the text, lighter below it, under the buttons. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-canvas/80 via-canvas/80 via-70% to-canvas/40 md:hidden"
      />
    </>
  );
}
