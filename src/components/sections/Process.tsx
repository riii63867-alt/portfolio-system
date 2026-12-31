const steps = [
  {
    project: "JobMatch",
    text: "Застосунок для пошуку роботи. Спочатку подивився, як показують вакансії Kaban4ik, OLX і robota.ua. Далі описав людину, яка шукає роботу, і продумав кожен її крок. Лише після цього намалював екрани.",
  },
  {
    project: "HealthyTanya",
    text: "Інтернет-магазин, який ми робили командою. Я уявив покупчиню, фітнес-тренерку Юлю, і продумав її шлях від пошуку товару до замовлення. Подивився, як влаштовані сайти конкурентів: YUKA, VESNA і BOGIKA. А тоді зробив головну сторінку, каталог і оформлення замовлення.",
  },
  {
    project: "Parkova Kava",
    text: "Сайт кав'ярні, мій перший проєкт. Спершу подивився на сайти конкурентів і накреслив простий план сторінки: де буде меню, де фото, а де контакти.",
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
