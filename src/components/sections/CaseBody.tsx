import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import * as React from "react";
import type { ComponentProps, ReactNode } from "react";
import { TextLink } from "@/components/TextLink";

type Children = { children?: ReactNode };

function Heading({ level, children }: Children & { level: number }) {
  // h1 на сторінці один (назва кейсу), тому в тексті починаємо з h2.
  if (level <= 2) {
    return <h2 className="mt-4 font-display text-heading text-ink">{children}</h2>;
  }
  return <h3 className="mt-2 font-display text-lead text-ink">{children}</h3>;
}

function Picture({ src, alt = "" }: ComponentProps<"img">) {
  if (typeof src !== "string") return null;
  return (
    // Розміри лише резервують місце: h-auto бере пропорцію самої картинки.
    <Image
      src={src}
      alt={alt}
      width={1440}
      height={810}
      sizes="100vw"
      className="h-auto w-full rounded-card"
      // Оптимізатор не передає cookie, тому картинки превʼю беремо напряму.
      unoptimized={src.startsWith("/preview/")}
    />
  );
}

function List({ ordered, children }: Children & { ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`flex max-w-text flex-col gap-2 pl-6 ${ordered ? "list-decimal" : "list-disc"}`}
    >
      {children}
    </Tag>
  );
}

const components = {
  Heading,
  Picture,
  List,
  Paragraph: ({ children }: Children) => <p className="max-w-text">{children}</p>,
  Link: ({ href, children }: Children & { href: string }) => (
    <TextLink href={href}>{children}</TextLink>
  ),
  Quote: ({ children }: Children) => (
    <blockquote className="border-l-2 border-accent pl-4 text-ink-muted">
      {children}
    </blockquote>
  ),
};

// Теги, які Markdoc віддає за замовчуванням, → наші компоненти.
const byTag: Record<string, string> = {
  img: "Picture",
  p: "Paragraph",
  a: "Link",
  blockquote: "Quote",
};

function withComponents(node: RenderableTreeNode): RenderableTreeNode {
  if (Array.isArray(node)) return node.map(withComponents) as unknown as RenderableTreeNode;
  if (!Markdoc.Tag.isTag(node)) return node;

  const children = node.children.map(withComponents);
  const heading = /^h([1-6])$/.exec(node.name);
  if (heading) {
    return { ...node, name: "Heading", attributes: { level: Number(heading[1]) }, children };
  }
  if (node.name === "ul" || node.name === "ol") {
    return { ...node, name: "List", attributes: { ordered: node.name === "ol" }, children };
  }
  return { ...node, name: byTag[node.name] ?? node.name, children };
}

/** Текст кейсу з Keystatic (Markdoc) з картинками між абзацами. */
export function CaseBody({ content }: { content: RenderableTreeNode }) {
  return (
    <div className="flex flex-col gap-4 text-body text-ink">
      {Markdoc.renderers.react(withComponents(content), React, { components })}
    </div>
  );
}
