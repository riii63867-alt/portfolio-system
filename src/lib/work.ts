import { createReader } from "@keystatic/core/reader";
import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

export type Work = {
  slug: string;
  title: string;
  description: string;
  role: string;
  year: number | null;
  tags: string[];
  cover: string | null;
  coverAlt: string;
  ogImage: string | null;
};

/** Опубліковані кейси (без чернеток) у порядку поля order. */
export async function getWorks(): Promise<Work[]> {
  "use cache";
  cacheLife("max");

  const all = await reader.collections.work.all();

  return all
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      description: entry.description,
      role: entry.role,
      year: entry.year,
      tags: entry.tags.map((tag) => tag.trim()).filter(Boolean),
      cover: entry.cover,
      coverAlt: entry.coverAlt,
      ogImage: entry.ogImage,
    }));
}

/** Опублікований кейс за slug. Чернетка чи невідома адреса: undefined. */
export async function getWork(slug: string): Promise<Work | undefined> {
  const works = await getWorks();
  return works.find((work) => work.slug === slug);
}

/** Текст кейсу як дерево Markdoc. Викликати лише для опублікованого кейсу. */
export async function getWorkBody(slug: string): Promise<RenderableTreeNode> {
  "use cache";
  cacheLife("max");

  const entry = await reader.collections.work.readOrThrow(slug);
  const { node } = await entry.body();
  // 'use cache' повертає лише прості об'єкти, а transform дає екземпляри класів.
  return JSON.parse(JSON.stringify(Markdoc.transform(node)));
}
