import { Navigation } from "@/components/Navigation";

const brand = { label: "Roman Andrushchenko", href: "/" };

const navItems = [
  { label: "Роботи", href: "/#cases" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

/** Шапка: ім'я й навігація (обидва всередині компонента Navigation). */
export function Header() {
  return (
    <header id="nav" className="py-3">
      <Navigation brand={brand} items={navItems} />
    </header>
  );
}
