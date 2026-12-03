import { TextLink } from "@/components/TextLink";
import { ContactForm } from "./ContactForm";

/** Контакти: заголовок із посиланням на Behance, форма й посилання на /contact. */
export function Contacts() {
  return (
    <section
      id="contacts"
      className="mt-section grid scroll-mt-8 gap-8 lg:grid-cols-2"
    >
      <div className="flex flex-col items-start gap-4">
        <h2 className="font-display text-heading text-ink">Напишіть мені</h2>
        <p className="max-w-text font-sans text-body text-ink">
          Шукаю першу роботу junior або стажування. Відкритий до фрілансу.
        </p>
        <p className="font-sans text-body">
          <TextLink href="https://www.behance.net/romannikola85" external standalone>
            Behance
          </TextLink>
        </p>
      </div>
      <div className="flex flex-col items-start gap-4">
        <ContactForm />
        <p className="font-sans text-body">
          <TextLink href="/contact" standalone>
            Інші способи зв’язку — на сторінці „Контакти“
          </TextLink>
        </p>
      </div>
    </section>
  );
}
