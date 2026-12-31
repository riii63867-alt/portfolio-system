import placeholder from "@/assets/work-cover-placeholder.svg";
import { WorkCard } from "@/components/WorkCard";
import { IntroReveal } from "@/components/sections/IntroReveal";
import { ScrollReveal } from "@/components/sections/ScrollReveal";
import { pageMetadata } from "@/lib/seo";
import { getWorks } from "@/lib/work";

export const metadata = pageMetadata({
  title: "Роботи — Roman Andrushchenko",
  description:
    "Роботи дизайнера Roman Andrushchenko: сайти для кав'ярні й магазину та моє портфоліо.",
  path: "/work",
});

export default async function WorkPage() {
  const works = await getWorks();

  return (
    <IntroReveal>
    <section className="pt-8">
      <ScrollReveal>
      <h1 data-intro="title" className="font-display text-heading text-ink">Роботи</h1>
      {works.length > 0 ? (
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <li key={work.slug} data-reveal="item">
              <WorkCard
                title={work.title}
                description={work.description}
                imageSrc={work.cover ?? placeholder}
                imageAlt={work.coverAlt}
                href={`/work/${work.slug}`}
                tags={work.tags}
                year={work.year ?? undefined}
                workRole={work.role}
                headingLevel={2}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p data-reveal="text" className="mt-6 text-body text-ink-muted">Роботи скоро з&apos;являться.</p>
      )}
      </ScrollReveal>
    </section>
    </IntroReveal>
  );
}
