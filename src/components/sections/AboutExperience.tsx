import { ScrollReveal } from "./ScrollReveal";

/** «Про мене»: досвід. */
export function AboutExperience() {
  return (
    <ScrollReveal>
    <section id="about-experience" className="mt-section scroll-mt-8">
      <h2 data-reveal="title" className="font-display text-heading text-ink">З чим я працював</h2>
      <p data-reveal="text" className="mt-6 max-w-text font-sans text-body text-ink">
        Маю технічний досвід: працював водієм, автослюсарем і оператором дорожньо-будівної техніки, закінчив агрономічний факультет. У 2026 році пройшов курси
        з дизайну сайтів і застосунків. Тепер малюю сторінки й збираю з них готові
        сайти разом із Claude Code, помічником на основі штучного інтелекту.
      </p>
    </section>
    </ScrollReveal>
  );
}
