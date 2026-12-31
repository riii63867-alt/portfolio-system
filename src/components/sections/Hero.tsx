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
        Роблю лендинги для малого бізнесу
      </h1>
      <p data-intro="text" className="max-w-text font-display text-lead text-ink/80 md:text-ink-muted">
        Від макета у Figma до готового сайту в інтернеті.
      </p>
      <p data-intro="text" className="max-w-text font-sans text-body text-ink">
        Я Роман, UI/UX дизайнер із Харкова. Розкажіть про свою задачу, і я запропоную рішення.
      </p>
      <HeroActions />
    </section>
    </IntroReveal>
  );
}
