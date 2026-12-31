import { ScrollReveal } from "./ScrollReveal";

const tools = [
  "Figma — малюю, як виглядатиме ваш сайт.",
  "Claude Code — збираю з малюнка робочий сайт.",
  "Storybook — зберігаю готові кнопки й картки, щоб сайт був в одному стилі.",
  "GitHub — зберігаю всі версії сайту.",
  "Vercel — запускаю сайт в інтернеті.",
];

/** «Про мене»: інструменти. */
export function AboutTools() {
  return (
    <ScrollReveal>
      <section id="about-tools" className="mt-section scroll-mt-8">
        <h2 data-reveal="title" className="font-display text-heading text-ink">
          Інструменти
        </h2>
        <ul className="mt-6 grid gap-4 lg:grid-cols-2">
          {tools.map((tool) => (
            <li key={tool} data-reveal="item" className="rounded-card border border-accent-alt/50 bg-surface p-4 font-sans text-body text-ink shadow-glow shadow-accent-alt/20 lg:last:odd:col-span-2">
              {tool}
            </li>
          ))}
        </ul>
      </section>
    </ScrollReveal>
  );
}
