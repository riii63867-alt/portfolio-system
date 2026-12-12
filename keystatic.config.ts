import { collection, config, fields } from "@keystatic/core";

// Картинки кейсів. Keystatic сам додає теку з slug кейсу.
const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
};

// GitHub-режим: у продакшені (збірка Vercel) і локально при
// NEXT_PUBLIC_KEYSTATIC_GITHUB=1 (потрібно один раз, щоб створити GitHub App).
// Локальний режим: за замовчуванням у розробці, адмінка пише файли в проєкт.
const useGithub =
  process.env.NODE_ENV === "production" ||
  process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  // Без branchPrefix: збереження йдуть у поточну гілку (main), без нових гілок.
  storage: useGithub
    ? {
        kind: "github",
        repo: { owner: "riii63867-alt", name: "portfolio-system" },
      }
    : { kind: "local" },
  locale: "en-US",
  collections: {
    work: collection({
      label: "Work",
      slugField: "slug",
      // Окрема тека на кейс: src/content/work/<slug>/index.mdoc
      path: "src/content/work/*/",
      // Документ по центру, решта полів збоку.
      entryLayout: "content",
      format: { contentField: "body" },
      columns: ["title", "order", "draft"],
      // Кнопка «Preview» в адмінці: відкриває кейс на сайті, і чернетку теж.
      previewUrl: "/preview/start?slug={slug}",
      schema: {
        title: fields.text({
          label: "Title",
          description: "What you did, not just the product name",
        }),
        slug: fields.text({
          label: "Page address",
          description:
            "Latin lowercase letters, digits and hyphens, e.g. parkova-kava",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message:
                "Use only Latin lowercase letters, digits and hyphens, e.g. parkova-kava",
            },
          },
        }),
        role: fields.text({
          label: "Your role",
          description: "Your role in the project, e.g. UI/UX designer",
        }),
        year: fields.integer({
          label: "Year",
          description: "Year the project was made",
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "One tag per row: platform or industry",
          itemLabel: (props) => props.value,
        }),
        description: fields.text({
          label: "Short description",
          description: "1–2 short sentences for the card and search engines",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          description: "WebP, at least 1440 px wide",
          ...workImages,
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description: "What is shown in the cover image",
        }),
        body: fields.markdoc({
          label: "Case text",
          description: "Text with headings and WebP images between paragraphs",
          options: { image: workImages },
        }),
        ogImage: fields.image({
          label: "Share image",
          description: "JPG or PNG, 1200×630 px",
          ...workImages,
        }),
        order: fields.integer({
          label: "Order on the site",
          description: "1 = first in the list. Don't repeat numbers",
          validation: { isRequired: true },
        }),
        draft: fields.checkbox({
          label: "Draft (hide from the site)",
          description:
            "Checked = hidden from the site, but still visible on GitHub",
          defaultValue: false,
        }),
      },
    }),
  },
});
