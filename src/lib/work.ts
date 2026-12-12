import { createReader } from "@keystatic/core/reader";
import Markdoc, { type RenderableTreeNode, type Tag } from "@markdoc/markdoc";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import { cache } from "react";
import { getPreviewReader, previewRepo } from "@/lib/preview";
import keystaticConfig from "../../keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

// Спільне для локального читача й читача GitHub.
type ContentReader = Pick<typeof reader, "collections">;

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

/** Кейси з читача в порядку поля order; чернетки лише з `drafts`. */
async function readWorks(source: ContentReader, drafts = false): Promise<Work[]> {
  const all = await source.collections.work.all();

  return all
    .filter(({ entry }) => drafts || !entry.draft)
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

/** У GitHub-режимі нових картинок ще немає в деплої: беремо їх через превʼю. */
function previewImage(src: string): string {
  return previewRepo && src.startsWith("/images/work/")
    ? `/preview${src}`
    : src;
}

/**
 * Дані для режиму превʼю: усе разом із чернетками, без кешу між запитами.
 * Якщо GitHub недоступний, лише опубліковане з деплою. `use cache` тут не
 * викликаємо: у Draft Mode Next.js не зберігає такий кеш і пише помилку.
 * `null`: звичайний відвідувач.
 */
const getPreview = cache(async () => {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  const source = await getPreviewReader();
  if (source) {
    try {
      const works = await readWorks(source, true);
      return {
        source,
        works: works.map((work) => ({
          ...work,
          cover: work.cover && previewImage(work.cover),
        })),
        // Картинки з GitHub ведемо через превʼю.
        body: async (slug: string) =>
          withPreviewImages(await readBody(source, slug)),
      };
    } catch {
      // Саму помилку не логуємо, щоб у логи не потрапило нічого із запиту.
      console.error("Preview: could not read content from GitHub");
    }
  }

  return {
    works: await readWorks(reader),
    body: (slug: string) => readBody(reader, slug),
  };
});

/** Лише опубліковані кейси. Тільки це бачать відвідувачі й збірка. */
export async function getPublishedWorks(): Promise<Work[]> {
  "use cache";
  cacheLife("max");

  return readWorks(reader);
}

/** Кейси для сторінок; у режимі превʼю разом із чернетками. */
export async function getWorks(): Promise<Work[]> {
  const preview = await getPreview();
  return preview ? preview.works : getPublishedWorks();
}

/** Кейс за slug. Невідома адреса, а поза превʼю й чернетка: undefined. */
export async function getWork(slug: string): Promise<Work | undefined> {
  const works = await getWorks();
  return works.find((work) => work.slug === slug);
}

async function readBody(source: ContentReader, slug: string) {
  const entry = await source.collections.work.readOrThrow(slug);
  const { node } = await entry.body();
  // 'use cache' повертає лише прості об'єкти, а transform дає екземпляри класів.
  return JSON.parse(JSON.stringify(Markdoc.transform(node))) as RenderableTreeNode;
}

async function getPublishedBody(slug: string): Promise<RenderableTreeNode> {
  "use cache";
  cacheLife("max");

  return readBody(reader, slug);
}

/** Картинки в тексті теж ведемо через превʼю. */
function withPreviewImages(node: RenderableTreeNode): RenderableTreeNode {
  if (Array.isArray(node)) {
    return node.map(withPreviewImages) as unknown as RenderableTreeNode;
  }
  // Після JSON це звичайні об'єкти з тими самими полями, що й Markdoc.Tag.
  if (!node || typeof node !== "object" || !("name" in node)) return node;

  const tag = node as Tag;
  const src = tag.attributes?.src;
  return {
    ...tag,
    attributes:
      tag.name === "img" && typeof src === "string"
        ? { ...tag.attributes, src: previewImage(src) }
        : tag.attributes,
    children: tag.children.map(withPreviewImages),
  } as Tag;
}

/** Текст кейсу як дерево Markdoc. Викликати лише для кейсу з `getWork`. */
export async function getWorkBody(slug: string): Promise<RenderableTreeNode> {
  const preview = await getPreview();
  return preview ? preview.body(slug) : getPublishedBody(slug);
}
