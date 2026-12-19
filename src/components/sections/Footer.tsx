import { TextLink } from "@/components/TextLink";
import { ScrollReveal } from "./ScrollReveal";

/** Футер: ім'я, рік і посилання на «Про мене», «Контакти» та Behance. */
export function Footer() {
  return (
    <footer
      id="footer"
      className="mt-section flex flex-col items-start gap-2 py-6 text-body md:flex-row md:items-center md:justify-between md:gap-4"
    >
      <ScrollReveal>
      <p data-reveal="item" className="text-ink">Roman Andrushchenko</p>
      <p data-reveal="item" className="text-ink-muted">2026</p>
      <nav aria-label="Посилання футера">
        <ul className="flex flex-col items-start md:flex-row md:items-center md:gap-4">
          <li data-reveal="item">
            <TextLink href="/about" standalone>
              Про мене
            </TextLink>
          </li>
          <li data-reveal="item">
            <TextLink href="/contact" standalone>
              Контакти
            </TextLink>
          </li>
          <li data-reveal="item">
            <TextLink href="https://www.behance.net/romannikola85" external standalone>
              Behance
            </TextLink>
          </li>
        </ul>
      </nav>
      </ScrollReveal>
    </footer>
  );
}
