import { TextLink } from "@/components/TextLink";

/** Футер: ім'я, рік і посилання на Behance. */
export function Footer() {
  return (
    <footer
      id="footer"
      className="mt-section flex flex-col items-start gap-2 py-6 text-body md:flex-row md:items-center md:justify-between md:gap-4"
    >
      <p className="text-ink">Roman Andrushchenko</p>
      <p className="text-ink-muted">2026</p>
      <TextLink href="https://www.behance.net/romannikola85" external standalone>
        Behance
      </TextLink>
    </footer>
  );
}
