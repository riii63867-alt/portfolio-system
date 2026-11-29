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
const style =
  "rounded-control text-accent underline transition-colors hover:text-accent-alt " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-alt";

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
