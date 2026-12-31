import { ScrollReveal } from "./ScrollReveal";

const facts = [
  "Перед макетом аналізую конкурентів.",
  "Для застосунку пошуку роботи JobMatch будував userflow.",
  "Це портфоліо спроєктував і зібрав із Claude Code та опублікував на Vercel.",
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
          <li key={fact} data-reveal="item" className="rounded-card transition-state border border-accent-alt/50 bg-surface p-4 font-sans text-body text-ink hover:border-accent-alt hover:neon-glow">
            {fact}
          </li>
        ))}
      </ul>
    </section>
    </ScrollReveal>
  );
}
