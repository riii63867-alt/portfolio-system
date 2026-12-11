import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { TextLink } from "@/components/TextLink";
import { CaseBody } from "@/components/sections/CaseBody";
import { getWork, getWorkBody, getWorks } from "@/lib/work";

// Невідома адреса чи чернетка чекає на готову сторінку й одразу отримує 404,
// а не порожню оболонку з кодом 200.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const works = await getWorks();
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

  return {
    title: work.title,
    description: work.description,
    openGraph: {
      type: "article",
      title: work.title,
      description: work.description,
      url: `/work/${work.slug}`,
      images: work.ogImage ? [work.ogImage] : undefined,
    },
  };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) notFound();
  const body = await getWorkBody(work.slug);

  return (
    <article className="flex flex-col gap-6 pt-8">
      {work.cover ? (
        <div className="relative aspect-cover w-full overflow-hidden rounded-card border border-line">
          <Image
            src={work.cover}
            alt={work.coverAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <h1 className="font-display text-heading text-ink">{work.title}</h1>
      <dl className="flex flex-col gap-2 text-body md:flex-row md:gap-8">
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
        <ul aria-label="Теги" className="flex flex-wrap gap-2">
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
      <CaseBody content={body} />
      <p>
        <TextLink href="/work" standalone>
          ← Усі роботи
        </TextLink>
      </p>
    </article>
  );
}
