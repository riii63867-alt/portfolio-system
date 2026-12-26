import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import placeholder from "@/assets/work-cover-placeholder.svg";
import { TextLink } from "@/components/TextLink";
import { WorkCard } from "@/components/WorkCard";
import { IntroReveal } from "@/components/sections/IntroReveal";
import { ScrollReveal } from "@/components/sections/ScrollReveal";
import { CaseBody } from "@/components/sections/CaseBody";
import { pageMetadata } from "@/lib/seo";
import {
  getPublishedWorks,
  getWork,
  getWorkBody,
  getWorks,
} from "@/lib/work";

// Невідома адреса чи чернетка чекає на готову сторінку й одразу отримує 404,
// а не порожню оболонку з кодом 200.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  // Під час збірки запиту немає, тож лише опубліковані.
  const works = await getPublishedWorks();
  // Cache Components вимагає хоча б один параметр. Заглушка віддає 404.
  if (works.length === 0) return [{ slug: "__empty__" }];
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) notFound();

  return pageMetadata({
    title: work.title,
    description: work.description,
    path: `/work/${work.slug}`,
    type: "article",
    image: work.ogImage,
  });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) notFound();
  const body = await getWorkBody(work.slug);
  const others = (await getWorks()).filter((item) => item.slug !== work.slug);

  return (
    <IntroReveal>
    <article className="flex flex-col gap-6 pt-8">
      {work.cover ? (
        // Обгортка за розміром картинки: уся обкладинка без обрізання, тому без паралакса.
        <div data-intro="photo" className="w-fit max-w-full self-start overflow-hidden rounded-card border border-line">
          <Image
            src={work.cover}
            alt={work.coverAlt}
            width={2880}
            height={1512}
            preload
            unoptimized={work.cover.startsWith("/preview/")}
            sizes="100vw"
            className="h-auto max-h-cover w-auto max-w-full"
          />
        </div>
      ) : null}
      <h1 data-intro="title" className="font-display text-heading text-ink">{work.title}</h1>
      <dl data-intro="text" className="flex flex-col gap-2 text-body md:flex-row md:gap-8">
        {work.role ? (
          <div className="flex gap-2">
            <dt className="text-ink-muted">Роль:</dt>
            <dd className="text-ink">{work.role}</dd>
          </div>
        ) : null}
        {work.year ? (
          <div className="flex gap-2">
            <dt className="text-ink-muted">Рік:</dt>
            <dd className="text-ink">{work.year}</dd>
          </div>
        ) : null}
      </dl>
      {work.tags.length > 0 ? (
        <ul data-intro="text" aria-label="Теги" className="flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-control border border-ink-muted px-3 py-2 text-caption text-accent-alt"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
      <ScrollReveal>
      <CaseBody content={body} />
      {others.length > 0 ? (
        <section aria-labelledby="other-works" className="mt-section">
          <h2 id="other-works" data-reveal="title" className="font-display text-heading text-ink">
            Інші роботи
          </h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <li key={item.slug} data-reveal="item">
                <WorkCard
                  title={item.title}
                  description={item.description}
                  imageSrc={item.cover ?? placeholder}
                  imageAlt={item.coverAlt}
                  href={`/work/${item.slug}`}
                  tags={item.tags}
                  year={item.year ?? undefined}
                  workRole={item.role}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <p data-reveal="text">
        <TextLink href="/work" standalone>
          ← Усі роботи
        </TextLink>
      </p>
      </ScrollReveal>
    </article>
    </IntroReveal>
  );
}
