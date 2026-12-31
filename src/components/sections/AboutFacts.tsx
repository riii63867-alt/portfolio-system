import { ScrollReveal } from "./ScrollReveal";

const facts = [
  "Перед роботою дивлюся, які сайти у конкурентів.",
  "Для застосунку пошуку роботи JobMatch продумав, як людина переходить від екрана до екрана.",
  "Цей сайт придумав сам, зібрав разом із Claude Code й запустив в інтернеті.",
  "Поза дизайном люблю техніку, майструвати та кататися на електровелосипеді лісом і біля озера.",
];

/** «Про мене»: факти. */
export function AboutFacts() {
  return (
    <ScrollReveal>
    <section id="about-facts" className="mt-section scroll-mt-8">
      <h2 data-reveal="title" className="font-display text-heading text-ink">
        Кілька фактів про мене
      </h2>
      <ul className="mt-6 grid gap-4 lg:grid-cols-2">
        {facts.map((fact) => (
          <li key={fact} data-reveal="item" className="rounded-card border border-accent-alt/50 bg-surface p-4 font-sans text-body text-ink shadow-glow shadow-accent-alt/20">
            {fact}
          </li>
        ))}
      </ul>
    </section>
    </ScrollReveal>
  );
}
