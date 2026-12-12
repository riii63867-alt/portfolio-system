import { draftMode } from "next/headers";
import { exitPreview } from "@/app/preview/actions";
import { Button } from "@/components/Button";
import { getPreviewToken, previewRepo } from "@/lib/preview";

/** Плашка режиму превʼю з кнопкою виходу. Відвідувачі її не бачать. */
export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  // Токен GitHub живе кілька годин; сам він на сторінку не потрапляє.
  const signedOut = previewRepo !== null && !(await getPreviewToken());

  return (
    <aside
      aria-label="Режим превʼю"
      className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-card border border-accent bg-surface p-4"
    >
      <p className="max-w-text text-body text-ink">
        Режим превʼю
        {signedOut
          ? ": вхід у GitHub завершився, тому видно лише опубліковане. Відкрийте адмінку ще раз."
          : ""}
      </p>
      <form action={exitPreview}>
        <Button type="submit" variant="secondary">
          Вийти з превʼю
        </Button>
      </form>
    </aside>
  );
}
