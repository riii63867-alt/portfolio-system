"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Button } from "../Button";

export type NavigationItem = {
  /** Текст пункту меню. */
  label: string;
  /** Адреса сторінки або сторінки з якорем, наприклад `/about` чи `/#cases`. */
  href: string;
};

export type NavigationProps = {
  /** Ім'я зліва: посилання на головну. */
  brand: NavigationItem;
  /** Пункти меню в порядку показу. */
  items: NavigationItem[];
  /** Назва навігації для скрінрідера. */
  label?: string;
};

// Shared by every item: control radius, scale spacing.
// The transparent border stays as it is (never changes), so the item keeps its size.
// py-3 plus the line height keeps the hit area at 44px or more.
// Hover: only a neon glow on the letters (text-shadow). Keyboard focus: the same glow plus
// a 2px underline (text-decoration, so no size change); they replace the rectangular
// outline, which is switched off. focus-visible turns the transition off, so focus shows at once.
const itemBase =
  "block rounded-control border border-transparent px-4 py-3 font-sans text-label " +
  "transition-state decoration-2 decoration-accent-alt underline-offset-4 " +
  "focus-visible:underline focus-visible:transition-none focus-visible:outline-none";

const itemDefault =
  "text-ink hover:text-accent-alt hover:neon-text-alt " +
  "focus-visible:text-accent-alt focus-visible:neon-text-alt";
// Current page: blue with a light glow; hover and focus make the glow full.
const itemActive =
  "text-accent-alt neon-text-soft hover:neon-text-alt focus-visible:neon-text-alt";

/**
 * Навігація сайту: ім'я зліва, пункти в рядок на широкому екрані, меню з кнопкою на вузькому.
 * Повну інструкцію дивись на вкладці Docs.
 */
export function Navigation({
  brand,
  items,
  label = "Головна навігація",
}: NavigationProps) {
  const pathname = usePathname();
  // The menu is open only for the page it was opened on, so a change of
  // address closes it without an effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const listId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // An item is current when its address has no anchor and matches the page.
  // Anchor links (/#cases) point into a page, not at a page, so they never are.
  function isCurrent(href: string) {
    const [path, hash] = href.split("#");
    return !hash && path === pathname;
  }

  function close() {
    setOpenedOn(null);
    buttonRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && open) {
      event.stopPropagation();
      close();
    }
  }

  return (
    <nav
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="relative flex items-center justify-between gap-4"
    >
      <Link
        href={brand.href}
        className={`rounded-control py-3 font-display text-lead font-bold text-accent outline-accent-alt transition-state hover:text-accent hover:neon-text focus-visible:text-accent focus-visible:neon-text focus-visible:outline-2 focus-visible:outline-offset-2`}
      >
        {brand.label}
      </Link>
      <Button
        variant="secondary"
        ref={buttonRef}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpenedOn(open ? null : pathname)}
        className="lg:hidden"
      >
        <span className="flex items-center gap-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          >
            {open ? (
              <path d="M5 5L19 19M19 5L5 19" />
            ) : (
              <path d="M3 6H21M3 12H21M3 18H21" />
            )}
          </svg>
          Меню
        </span>
      </Button>
      {/* Closed menu is fully hidden (display: none) but stays in the markup.
          The `hidden` attribute is not used: Tailwind makes it !important,
          so it would also hide the list from 1024, where it is always shown in a row. */}
      <ul
        id={listId}
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full z-10 mt-2 max-lg:skew-panel max-lg:px-4 max-lg:py-3 lg:static lg:mt-0 lg:flex lg:gap-4`}
      >
        {items.map((item) => {
          const current = isCurrent(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={() => {
                  if (open) close();
                }}
                className={`${itemBase} ${current ? itemActive : itemDefault}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
