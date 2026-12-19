import { IntroReveal } from "./IntroReveal";

/** «Контакти»: заголовок сторінки. */
export function ContactIntro() {
  return (
    <IntroReveal>
    <section id="contact-intro" className="flex scroll-mt-8 flex-col gap-6 pt-8">
      <h1 data-intro="title" className="font-display text-heading text-ink">Контакти</h1>
      <p data-intro="text" className="max-w-text font-sans text-body text-ink">
        Напишіть про свою задачу або просто привітайтеся.
      </p>
    </section>
    </IntroReveal>
  );
}
