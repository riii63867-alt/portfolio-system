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
      <p className="max-w-text font-display text-lead text-ink-muted">
        Проєктую вебсайти й мобільні застосунки у Figma, збираю й запускаю
        сайти з Claude&nbsp;Code.
      </p>
      <p className="max-w-text font-sans text-body text-ink">
        Шукаю першу роботу junior або стажування. Відкритий до фрілансу.
      </p>
      <HeroActions />
    </section>
  );
}
