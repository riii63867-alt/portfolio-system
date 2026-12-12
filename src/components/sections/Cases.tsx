import placeholder from "@/assets/work-cover-placeholder.svg";
import { TextLink } from "@/components/TextLink";
import { WorkCard } from "@/components/WorkCard";
import { getWorks } from "@/lib/work";

/** Вибрані роботи: опубліковані кейси з Keystatic. */
export async function Cases() {
  const works = await getWorks();

  return (
    <section id="cases" className="mt-section scroll-mt-8">
      <h2 className="font-display text-heading text-ink">Вибрані роботи</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {works.map((work) => (
          <WorkCard
            key={work.slug}
            title={work.title}
            description={work.description}
            imageSrc={work.cover ?? placeholder}
            imageAlt={work.coverAlt}
            href={`/work/${work.slug}`}
            tags={work.tags}
            year={work.year ?? undefined}
            workRole={work.role}
          />
        ))}
      </div>
      <p className="mt-6">
        <TextLink href="/work" standalone>
          Усі роботи
        </TextLink>
      </p>
    </section>
  );
}
