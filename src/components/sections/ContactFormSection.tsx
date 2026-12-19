import { ContactForm } from "./ContactForm";
import { ScrollReveal } from "./ScrollReveal";

/** «Контакти»: заголовок і та сама форма заявки, що на головній. */
export function ContactFormSection() {
  return (
    <ScrollReveal>
    <section
      id="contact-form"
      className="mt-section grid scroll-mt-8 gap-8 lg:grid-cols-2"
    >
      <h2 data-reveal="title" className="font-display text-heading text-ink">Або напишіть тут</h2>
      <div data-reveal="text" className="max-w-text lg:max-w-none">
        <ContactForm />
      </div>
    </section>
    </ScrollReveal>
  );
}
