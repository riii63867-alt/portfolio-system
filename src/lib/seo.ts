import type { Metadata } from "next";

/** Спільна картинка для шерингу: public/og-default.png, 1200×630. */
const defaultImage = {
  url: "/og-default.png",
  width: 1200,
  height: 630,
  alt: "Roman Andrushchenko — UI/UX дизайнер",
};

type PageSeo = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Власна картинка сторінки; без неї береться спільна. */
  image?: string | null;
};

/**
 * Metadata сторінки разом з Open Graph. Next.js не зливає `openGraph` із
 * layout, тому кожна сторінка задає його повністю.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
}: PageSeo): Metadata {
  return {
    title,
    description,
    openGraph: {
      type,
      title,
      description,
      url: path,
      images: [image ?? defaultImage],
    },
  };
}
