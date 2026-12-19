import { IntroReveal } from "@/components/sections/IntroReveal";

/** 404 усередині сайту, наприклад для чернетки чи невідомого кейсу. */
export default function NotFound() {
  return (
    <IntroReveal>
    <div className="flex flex-col gap-4 py-8">
      <h1 data-intro="title" className="font-display text-heading">404</h1>
      <p data-intro="text" className="text-body text-ink-muted">Сторінку не знайдено.</p>
    </div>
    </IntroReveal>
  );
}
