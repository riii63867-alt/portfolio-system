import { ScrollReveal } from "./ScrollReveal";

const tools = [
  "Figma — макети, прототипи й дизайн-система.",
  "Claude Code — збираю сайти за макетом.",
  "Storybook — документую компоненти й токени.",
  "GitHub — зберігаю код і історію змін.",
  "Vercel — публікую сайти.",
];

/** «Про мене»: інструменти. */
export function AboutTools() {
  return (
    <ScrollReveal>
      <section id="about-tools" className="mt-section scroll-mt-8">
        <h2 data-reveal="title" className="font-display text-heading text-ink">
          Інструменти
        </h2>
        <ul className="mt-6 grid gap-6 lg:grid-cols-2">
          {tools.map((tool) => (
            <li key={tool} data-reveal="item" className="max-w-text font-sans text-body text-ink">
              {tool}
            </li>
          ))}
        </ul>
      </section>
    </ScrollReveal>
  );
}
