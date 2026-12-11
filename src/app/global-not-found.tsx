import type { Metadata } from "next";
import SiteLayout from "./(site)/layout";

// Кореневих layout два (сайт і адмінка), тому 404 для невідомих адрес
// сама бере layout сайту: шапка, футер і стилі лишаються.
export const metadata: Metadata = {
  title: "Сторінку не знайдено — Roman Andrushchenko",
};

export default function GlobalNotFound() {
  return (
    <SiteLayout params={Promise.resolve({})}>
      <div className="flex flex-col gap-4 py-8">
        <h1 className="font-display text-heading">404</h1>
        <p className="text-body text-ink-muted">Сторінку не знайдено.</p>
      </div>
    </SiteLayout>
  );
}
