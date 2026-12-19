import { TextLink } from "@/components/TextLink";
import { ContactForm } from "./ContactForm";
import { ScrollReveal } from "./ScrollReveal";

/** Контакти: заголовок із посиланням на Behance, форма й посилання на /contact. */
export function Contacts() {
  return (
    <ScrollReveal>
    <section
      id="contacts"
      className="mt-section grid scroll-mt-8 gap-8 lg:grid-cols-2"
    >
      <div className="flex flex-col items-start gap-4">
        <h2 data-reveal="title" className="font-display text-heading text-ink">Напишіть мені</h2>
        <p data-reveal="text" className="max-w-text font-sans text-body text-ink">
          Відкритий до junior-позицій і стажування в UI/UX. Беруся за фріланс-проєкти.
        </p>
        <p data-reveal="text" className="font-sans text-body">
          <TextLink href="https://www.behance.net/romannikola85" external standalone>
            Behance
          </TextLink>
        </p>
      </div>
      <div data-reveal="text" className="flex flex-col gap-4">
        <ContactForm />
        <p className="font-sans text-body">
          <TextLink href="/contact" standalone>
            Інші способи зв’язку — на сторінці „Контакти“
          </TextLink>
        </p>
      </div>
    </section>
    </ScrollReveal>
  );
}
