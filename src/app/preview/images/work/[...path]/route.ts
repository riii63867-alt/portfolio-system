import { draftMode } from "next/headers";
import { fetchFromRepo, getPreviewToken, previewRepo } from "@/lib/preview";

const types: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

const notFound = () => new Response("Not found", { status: 404 });

/** Картинка кейсу з GitHub для превʼю: у деплої її може ще не бути. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/preview/images/work/[...path]">,
) {
  const { isEnabled } = await draftMode();
  if (!isEnabled || !previewRepo) return notFound();

  const token = await getPreviewToken();
  if (!token) return notFound();

  const { path } = await params;
  const parts = path.map((part) => decodeURIComponent(part));
  const type = types[parts.at(-1)?.split(".").at(-1)?.toLowerCase() ?? ""];
  // Без виходу з теки картинок.
  if (!type || parts.some((part) => part.startsWith(".") || /[/\\]/.test(part))) {
    return notFound();
  }

  const file = parts.map(encodeURIComponent).join("/");
  const res = await fetchFromRepo(
    `/contents/public/images/work/${file}`,
    token,
    "application/vnd.github.raw+json",
  );
  if (!res.ok) return notFound();

  return new Response(res.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
