import "server-only";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies } from "next/headers";
import keystaticConfig from "../../keystatic.config";

// Звідки превʼю читає чернетки. Тільки для сервера: тут є токен GitHub.

const { storage } = keystaticConfig;
const repo = storage.kind === "github" ? storage.repo : null;

/** `owner/name` у GitHub-режимі; `null` у локальному, де токен не потрібен. */
export const previewRepo: `${string}/${string}` | null =
  repo === null || typeof repo === "string"
    ? repo
    : `${repo.owner}/${repo.name}`;

/** Токен із cookie, яку ставить Keystatic після входу. Нікуди його не виводити. */
export async function getPreviewToken(): Promise<string | undefined> {
  return (await cookies()).get("keystatic-gh-access-token")?.value;
}

/** Запит до репозиторію від імені того, хто увійшов в адмінку. */
export function fetchFromRepo(path: string, token: string, accept: string) {
  return fetch(`https://api.github.com/repos/${previewRepo}${path}`, {
    headers: { Accept: accept, Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
}

/**
 * Читач контенту для превʼю: свіжий `main` з GitHub, ще до нового деплою
 * (локально: файли проєкту). Без токена повертає `null`.
 */
export async function getPreviewReader() {
  if (!previewRepo) return createReader(process.cwd(), keystaticConfig);
  const token = await getPreviewToken();
  if (!token) return null;
  return createGitHubReader(keystaticConfig, { repo: previewRepo, token });
}
