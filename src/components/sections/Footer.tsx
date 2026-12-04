import { TextLink } from "@/components/TextLink";

/** Футер: ім'я, рік і посилання на «Про мене», «Контакти» та Behance. */
export function Footer() {
  return (
    <footer
      id="footer"
      className="mt-section flex flex-col items-start gap-2 py-6 text-body md:flex-row md:items-center md:justify-between md:gap-4"
    >
      <p className="text-ink">Roman Andrushchenko</p>
      <p className="text-ink-muted">2026</p>
      <nav aria-label="Посилання футера">
        <ul className="flex flex-col items-start md:flex-row md:items-center md:gap-4">
          <li>
            <TextLink href="/about" standalone>
              Про мене
            </TextLink>
          </li>
          <li>
            <TextLink href="/contact" standalone>
              Контакти
            </TextLink>
          </li>
          <li>
            <TextLink href="https://www.behance.net/romannikola85" external standalone>
              Behance
            </TextLink>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
