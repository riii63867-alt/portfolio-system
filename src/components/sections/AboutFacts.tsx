const facts = [
  "Перед макетом аналізую конкурентів.",
  "Для застосунку пошуку роботи JobMatch будував userflow.",
  "Перший лендинг зробив самостійно, а в HealthyTanya працював у команді з трьох людей.",
  "Поза дизайном люблю техніку, майструвати та кататися на електровелосипеді лісом і біля озера.",
];

/** «Про мене»: факти. */
export function AboutFacts() {
  return (
    <section id="about-facts" className="mt-section scroll-mt-8">
      <h2 className="font-display text-heading text-ink">
        Кілька фактів про мене
      </h2>
      <ul className="mt-6 grid gap-6 lg:grid-cols-2">
        {facts.map((fact) => (
          <li key={fact} className="max-w-text font-sans text-body text-ink">
            {fact}
          </li>
        ))}
      </ul>
    </section>
  );
}
