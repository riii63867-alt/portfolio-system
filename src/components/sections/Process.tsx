const steps = [
  {
    project: "JobMatch",
    text: "Почав з аналізу конкурентів: Kaban4ik, OLX і robota.ua, щоб побачити, як вони показують вакансії. Далі описав персону, пройшов її шлях у CJM і побудував юзерфлоу. Лише після цього перейшов до екранів застосунку.",
  },
  {
    project: "HealthyTanya",
    text: "У командному проєкті кожен дизайнер працював зі своєю персоною. Я описав персону Юлю, фітнес-тренерку, пройшов її шлях у CJM і побудував юзерфлоу. Також проаналізував конкурентів: YUKA, VESNA і BOGIKA. На цій основі спроєктував головну, каталог і оформлення замовлення.",
  },
  {
    project: "Parkova Kava",
    text: "Це мій перший проєкт. Перед дизайном я проаналізував конкурентів і зробив вайрфрейм, щоб розкласти структуру сторінки: меню, галерею й контакти.",
  },
];

import { ScrollReveal } from "./ScrollReveal";

/** Як я працюю. */
export function Process() {
  return (
    <ScrollReveal>
    <section id="process" className="mt-section scroll-mt-8">
      <h2 data-reveal="title" className="font-display text-heading text-ink">Як я працюю</h2>
      <ul className="mt-6 grid gap-6 lg:grid-cols-3">
        {steps.map(({ project, text }) => (
          <li key={project} data-reveal="item" className="flex flex-col gap-2 max-lg:max-w-text">
            <h3 className="font-display text-lead text-ink">{project}</h3>
            <p className="font-sans text-body text-ink-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
    </ScrollReveal>
  );
}
