import Image from "next/image";
import type { ImageProps } from "next/image";
import { useId } from "react";

export type WorkCardProps = {
  /** Назва роботи. Виводиться заголовком і слугує назвою посилання. */
  title: string;
  /** Короткий опис роботи, один-два речення. */
  description: string;
  /** Обкладинка: шлях, адреса або імпортована картинка з `src/assets`. */
  imageSrc: ImageProps["src"];
  /** Альтернативний текст обкладинки. */
  imageAlt: string;
  /** Адреса кейсу, куди веде картка. */
  href: string;
  /** Робота без кейсу: картка лишається у фокусі, але не веде за посиланням. */
  disabled?: boolean;
  /** Пояснення, чому картка вимкнена. Видиме й читається скрінрідером через `aria-describedby`. */
  disabledReason?: string;
  /** Рік роботи. Показується під описом. */
  year?: number;
  /** Роль автора в проєкті. Показується під назвою. */
  workRole?: string;
  /** Теги: платформа чи галузь. Показуються під описом. */
  tags?: string[];
  /** Рівень заголовка назви: 3 усередині секції з `<h2>`, 2 одразу під `<h1>`. */
  headingLevel?: 2 | 3;
};

// Whole card is one link: square corners from the card radius token, spacing from the scale.
const base =
  "group flex flex-1 flex-col gap-4 rounded-card border bg-surface p-4 transition-state " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-alt";

// Thin accent-alt border plus a two-layer neon glow (box-shadow, see neon-glow):
// the border width does not change, so the card keeps its size.
const enabledStyle =
  "border-line hover:border-accent-alt hover:neon-glow " +
  "focus-visible:border-accent-alt focus-visible:neon-glow motion-safe:active:scale-98";
const disabledStyle = "cursor-not-allowed border-ink-muted";

/**
 * Картка роботи: обкладинка, назва й короткий опис в одному посилальному елементі.
 * Повну інструкцію дивись на вкладці Docs.
 */
export function WorkCard({
  title,
  description,
  imageSrc,
  imageAlt,
  href,
  disabled = false,
  disabledReason,
  year,
  workRole,
  tags = [],
  headingLevel = 3,
}: WorkCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const hasMeta = year !== undefined || tags.length > 0;
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const linkProps = disabled
    ? {
        // No href: nothing to follow. tabIndex and role keep it a focusable link.
        role: "link",
        tabIndex: 0,
        "aria-disabled": "true" as const,
        "aria-describedby": hasReason ? reasonId : undefined,
      }
    : { href };

  return (
    <div className="flex h-full flex-col gap-2">
      <a
        {...linkProps}
        className={`${base} ${disabled ? disabledStyle : enabledStyle}`}
      >
        <span className="relative block aspect-cover w-full overflow-hidden rounded-card">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="100vw"
            // Картинки превʼю чернеток потребують cookie, тому без оптимізатора.
            unoptimized={
              typeof imageSrc === "string" && imageSrc.startsWith("/preview/")
            }
            className={`object-cover${disabled ? " grayscale" : ""}`}
          />
        </span>
        <Heading
          className={`font-display text-lead transition-colors ${
            disabled ? "text-ink-muted" : "text-ink group-hover:text-accent-alt"
          }`}
        >
          {title}
        </Heading>
        {workRole ? (
          <p className="font-sans text-caption text-ink">Роль: {workRole}</p>
        ) : null}
        <p className="font-sans text-body text-ink-muted">{description}</p>
        {hasMeta ? (
          <span className="mt-auto flex flex-wrap items-center gap-2 font-sans text-caption">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-control border border-ink-muted px-3 py-2 text-accent-alt"
              >
                {tag}
              </span>
            ))}
            {year !== undefined ? (
              <span className="ml-auto text-ink-muted">{year}</span>
            ) : null}
          </span>
        ) : null}
      </a>
      {hasReason ? (
        <p id={reasonId} className="font-sans text-caption text-ink-muted">
          {disabledReason}
        </p>
      ) : null}
    </div>
  );
}
