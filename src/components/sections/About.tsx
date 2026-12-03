import { TextLink } from "@/components/TextLink";

/** Про мене: короткий текст і посилання на сторінку /about. */
export function About() {
  return (
    <section id="about" className="mt-section scroll-mt-8">
      <h2 className="font-display text-heading text-ink">Про мене</h2>
      <p className="mt-6 max-w-text font-sans text-body text-ink">
        Я UI/UX-дизайнер із Харкова з технічним бекграундом. Проєктую
        інтерфейси у Figma, збираю й запускаю сайти з Claude Code.
      </p>
      <p className="mt-4 font-sans text-body">
        <TextLink href="/about" standalone>
          Більше про мене
        </TextLink>
      </p>
    </section>
  );
}
