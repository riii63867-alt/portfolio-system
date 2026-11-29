const steps = [
  {
    project: "JobMatch",
    text: "Аналіз конкурентів (Kaban4ik, OLX, robota.ua), персона, CJM і юзерфлоу перед екранами.",
  },
  {
    project: "HealthyTanya",
    text: "CJM персони Юлі.",
  },
  {
    project: "Parkova Kava",
    text: "Аналіз конкурентів і вайрфрейм перед дизайном.",
  },
];

/** Як я працюю. */
export function Process() {
  return (
    <section id="process" className="mt-section scroll-mt-8">
      <h2 className="font-display text-heading text-ink">Як я працюю</h2>
      <ul className="mt-6 grid gap-6 lg:grid-cols-3">
        {steps.map(({ project, text }) => (
          <li key={project} className="flex flex-col gap-2 max-lg:max-w-text">
            <h3 className="font-display text-lead text-ink">{project}</h3>
            <p className="font-sans text-body text-ink-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
