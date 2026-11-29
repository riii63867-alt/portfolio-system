import { HeroActions } from "./HeroActions";

/** Перший екран. */
export function Hero() {
  return (
    <section id="hero" className="flex flex-col gap-6 pt-8">
      <h1 className="font-display text-heading text-ink">
        Roman Andrushchenko, UI/UX дизайнер
      </h1>
      <p className="max-w-text font-display text-lead text-ink-muted">
        Проєктую інтерфейси вебу й мобільних застосунків: від аналізу
        конкурентів і шляху користувача до макета.
      </p>
      <HeroActions />
    </section>
  );
}
