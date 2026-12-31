import { TextLink } from "@/components/TextLink";
import { ScrollReveal } from "./ScrollReveal";

/** Про мене: короткий текст і посилання на сторінку /about. */
export function About() {
  return (
    <ScrollReveal>
    <section id="about" className="mt-section scroll-mt-8">
      <h2 data-reveal="title" className="font-display text-heading text-ink">Про мене</h2>
      <p data-reveal="text" className="mt-6 max-w-text font-sans text-body text-ink">
        Я дизайнер сайтів із Харкова, раніше працював із технікою. Малюю, як
        виглядатиме ваш сайт, а потім збираю його й запускаю в інтернеті.
      </p>
      <p data-reveal="text" className="mt-4 font-sans text-body">
        <TextLink href="/about" standalone>
          Більше про мене
        </TextLink>
      </p>
    </section>
    </ScrollReveal>
  );
}
