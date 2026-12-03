import Link from "next/link";
import { Navigation } from "@/components/Navigation";

const navItems = [
  { label: "Роботи", href: "/#cases" },
  { label: "Про мене", href: "/#about" },
  { label: "Контакти", href: "/#contacts" },
];

/** Шапка: ім'я з посиланням на головну й навігація. */
export function Header() {
  return (
    <header
      id="nav"
      className="flex items-start justify-between gap-4 py-6 md:items-center"
    >
      <Link
        href="/"
        className="rounded-control md:py-3 font-display text-lead font-bold text-ink transition-colors hover:text-accent-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-alt"
      >
        Roman Andrushchenko
      </Link>
      <Navigation items={navItems} />
    </header>
  );
}
