import { HeroActions } from "./HeroActions";
import { HeroCircuit } from "./HeroCircuit";

/** Перший екран. */
export function Hero() {
  return (
    <section id="hero" className="relative isolate flex flex-col gap-6 pt-8">
      <HeroCircuit />
      <h1 className="font-display text-heading text-ink">
        Roman Andrushchenko, UI/UX дизайнер
      </h1>
      <p className="max-w-text font-display text-lead text-ink/80 md:text-ink-muted">
        Проєктую вебсайти й мобільні застосунки у Figma, збираю й запускаю
        сайти з Claude&nbsp;Code.
      </p>
      <p className="max-w-text font-sans text-body text-ink">
        Відкритий до junior-позицій і стажування в UI/UX. Беруся за фріланс-проєкти.
      </p>
      <HeroActions />
    </section>
  );
}
