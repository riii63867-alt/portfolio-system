import { HeroActions } from "./HeroActions";
import { HeroCircuit } from "./HeroCircuit";
import { IntroReveal } from "./IntroReveal";

/** Перший екран. */
export function Hero() {
  return (
    <IntroReveal>
    <section id="hero" className="relative isolate flex flex-col gap-6 pt-8">
      <HeroCircuit />
      <h1 data-intro="title" className="max-w-text font-display text-heading text-ink">
        Допоможу бізнесу й майстрам отримувати замовлення через сайт
      </h1>
      <p data-intro="text" className="max-w-text font-display text-lead text-ink/80 md:text-ink-muted">
        Роблю односторінкові сайти, де видно, що ви пропонуєте, скільки це коштує і як замовити.
      </p>
      <p data-intro="text" className="max-w-text font-sans text-body text-ink">
        Я Роман, дизайнер сайтів. Автосервіс, кафе чи майстерня:
        розкажіть, чим займаєтесь, і я підкажу, що саме вам потрібно.
      </p>
      <HeroActions />
    </section>
    </IntroReveal>
  );
}
