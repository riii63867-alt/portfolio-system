import { HeroActions } from "./HeroActions";
import { HeroCircuit } from "./HeroCircuit";
import { IntroReveal } from "./IntroReveal";

/** Перший екран. */
export function Hero() {
  return (
    <IntroReveal>
    <section id="hero" className="relative isolate flex flex-col gap-6 pt-8">
      <HeroCircuit />
      <h1 data-intro="title" className="font-display text-heading text-ink">
        Roman Andrushchenko, UI/UX дизайнер
      </h1>
      <p data-intro="text" className="max-w-text font-display text-lead text-ink/80 md:text-ink-muted">
        Проєктую вебсайти й мобільні застосунки у Figma, збираю й запускаю
        сайти з Claude&nbsp;Code.
      </p>
      <p data-intro="text" className="max-w-text font-sans text-body text-ink">
        Відкритий до junior-позицій і стажування в UI/UX. Беруся за фріланс-проєкти.
      </p>
      <HeroActions />
    </section>
    </IntroReveal>
  );
}
