"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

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

// Shared by every item: control radius, scale spacing, visible ring on focus.
// The border is transparent by default so hover can show the ring without shifting layout.
// py-3 plus the line height keeps the hit area at 44px or more.
const itemBase =
  "block rounded-control border border-transparent px-4 py-3 font-sans text-label " +
  "transition-colors hover:border-accent-alt " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-alt";

const itemDefault = "text-ink hover:text-accent-alt focus-visible:text-accent-alt";
const itemActive = "text-accent hover:text-accent-alt focus-visible:text-accent-alt";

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

  const brandCurrent = isCurrent(brand.href);

  return (
    <nav
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="relative flex items-center justify-between gap-4"
    >
      <Link
        href={brand.href}
        aria-current={brandCurrent ? "page" : undefined}
        className={`rounded-control py-3 font-display text-lead font-bold transition-colors hover:text-accent-alt focus-visible:text-accent-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-alt ${brandCurrent ? "text-accent" : "text-ink"}`}
      >
        {brand.label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpenedOn(open ? null : pathname)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-control border border-ink-muted px-4 py-3 font-sans text-button text-ink transition-colors hover:border-accent-alt hover:text-accent-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-alt lg:hidden"
      >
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
      </button>
      {/* Closed menu is fully hidden (display: none) but stays in the markup.
          The `hidden` attribute is not used: Tailwind makes it !important,
          so it would also hide the list from 1024, where it is always shown in a row. */}
      <ul
        id={listId}
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full z-10 mt-2 border border-ink-muted bg-canvas p-2 lg:static lg:mt-0 lg:flex lg:gap-4 lg:border-0 lg:bg-transparent lg:p-0`}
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
