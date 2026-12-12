import placeholder from "@/assets/work-cover-placeholder.svg";
import { WorkCard } from "@/components/WorkCard";
import { pageMetadata } from "@/lib/seo";
import { getWorks } from "@/lib/work";

export const metadata = pageMetadata({
  title: "Роботи — Roman Andrushchenko",
  description:
    "Кейси UI/UX-дизайнера Roman Andrushchenko: вебсайти й мобільні застосунки.",
  path: "/work",
});

export default async function WorkPage() {
  const works = await getWorks();

  return (
    <section className="pt-8">
      <h1 className="font-display text-heading text-ink">Роботи</h1>
      {works.length > 0 ? (
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <li key={work.slug}>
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
        <p className="mt-6 text-body text-ink-muted">Кейси скоро з&apos;являться.</p>
      )}
    </section>
  );
}
