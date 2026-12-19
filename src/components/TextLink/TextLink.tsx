import type { ReactNode } from "react";

export type TextLinkProps = {
  /** Адреса, куди веде посилання. */
  href: string;
  /** Текст посилання. */
  children: ReactNode;
  /** Відкриває посилання в новій вкладці з `rel="noopener noreferrer"`. */
  external?: boolean;
  /** Окреме посилання (не всередині речення): вища зона натискання. */
  standalone?: boolean;
};

// Font family and size are inherited from the surrounding text.
// Hover: blue letters with a neon glow (text-shadow). Keyboard focus: the same glow and the
// underline thickens from 1px to 2px; no rectangular outline. None of this changes the box,
// so size, position and line breaks stay as they are. Transition 200 ms (transition-state).
const style =
  "rounded-control text-accent underline decoration-1 transition-state " +
  "hover:text-accent-alt hover:neon-text-alt " +
  "focus-visible:text-accent-alt focus-visible:neon-text-alt focus-visible:decoration-2 " +
  "focus-visible:outline-none";

/**
 * Текстове посилання всередині речення або списку.
 * Повну інструкцію дивись на вкладці Docs.
 */
export function TextLink({
  href,
  children,
  external = false,
  standalone = false,
}: TextLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={standalone ? `${style} inline-block py-3` : style}
    >
      {children}
    </a>
  );
}
