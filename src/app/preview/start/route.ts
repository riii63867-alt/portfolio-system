import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { fetchFromRepo, getPreviewToken, previewRepo } from "@/lib/preview";

/** Превʼю вмикаємо лише тому, хто може записувати в репозиторій. */
async function canEdit() {
  const token = await getPreviewToken();
  if (!token) return false;
  const res = await fetchFromRepo("", token, "application/vnd.github+json");
  if (!res.ok) return false;
  const repo: { permissions?: { push?: boolean } } = await res.json();
  return repo.permissions?.push === true;
}

/** Сюди веде кнопка «Preview» в адмінці: `/preview/start?slug=<slug>`. */
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug") ?? "";
  // Лише дозволені символи, тож redirect не виведе за межі /work.
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return new Response("Not found", { status: 404 });
  }

  // У локальному режимі (лише розробка) входу через GitHub немає.
  if (previewRepo && !(await canEdit())) {
    return new Response(
      '<!doctype html><meta charset="utf-8"><p>Щоб побачити превʼю, увійдіть в <a href="/keystatic">адмінку</a> й натисніть Preview ще раз.</p>',
      { status: 401, headers: { "Content-Type": "text/html; charset=utf-8" } },
    );
  }

  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
