import Markdoc, { type RenderableTreeNode, type Tag } from "@markdoc/markdoc";
import Image from "next/image";
import * as React from "react";
import type { ComponentProps, ReactNode } from "react";
import { TextLink } from "@/components/TextLink";

type Children = { children?: ReactNode };

function Heading({ level, children }: Children & { level: number }) {
  // h1 на сторінці один (назва кейсу), тому в тексті починаємо з h2.
  if (level <= 2) {
    return <h2 data-reveal="title" className="mt-8 font-display text-heading text-ink">{children}</h2>;
  }
  return <h3 data-reveal="text" className="mt-4 font-display text-lead text-ink">{children}</h3>;
}

function Picture({ src, alt = "" }: ComponentProps<"img">) {
  if (typeof src !== "string") return null;
  return (
    // Розміри лише резервують місце: h-auto бере пропорцію самої картинки.
    <span data-reveal="photo" className="block overflow-hidden rounded-card">
    <Image
      src={src}
      alt={alt}
      width={1440}
      height={810}
      sizes="100vw"
      className="h-auto w-full"
      // Оптимізатор не передає cookie, тому картинки превʼю беремо напряму.
      unoptimized={src.startsWith("/preview/")}
    />
    </span>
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
  // Корінь, який Markdoc віддає як <article>: саме тут проміжки між блоками.
  Body: ({ children }: Children) => <div className="flex flex-col gap-4">{children}</div>,
  Heading,
  Picture,
  List,
  // Картинки: без <p>, щоб не вкладати блок у абзац. Ширина як у тексту.
  Figure: ({ children }: Children) => <div className="flex max-w-text flex-col gap-8 py-2">{children}</div>,
  Item: ({ children }: Children) => <li data-reveal="item">{children}</li>,
  Paragraph: ({ children }: Children) => (
    <p data-reveal="text" className="max-w-text">
      {children}
    </p>
  ),
  Link: ({ href, children }: Children & { href: string }) => (
    <TextLink href={href}>{children}</TextLink>
  ),
  Quote: ({ children }: Children) => (
    <blockquote data-reveal="text" className="border-l-2 border-accent pl-4 text-ink-muted">
      {children}
    </blockquote>
  ),
};

// Теги, які Markdoc віддає за замовчуванням, → наші компоненти.
const byTag: Record<string, string> = {
  article: "Body",
  img: "Picture",
  p: "Paragraph",
  a: "Link",
  blockquote: "Quote",
  li: "Item",
};

const isPicture = (node: RenderableTreeNode) => Markdoc.Tag.isTag(node) && node.name === "Picture";

/** Абзац із картинками ділимо: текст лишається в <p>, картинки підряд ідуть в один Figure. */
function splitParagraph(node: Tag, children: RenderableTreeNode[]): RenderableTreeNode[] {
  const groups: { pictures: boolean; items: RenderableTreeNode[] }[] = [];
  for (const child of children) {
    // Пробіли й переноси між картинками не розривають групу.
    if (typeof child === "string" && child.trim() === "") {
      groups.at(-1)?.items.push(child);
      continue;
    }
    const pictures = isPicture(child);
    const last = groups.at(-1);
    if (last?.pictures === pictures) last.items.push(child);
    else groups.push({ pictures, items: [child] });
  }
  return groups.map(({ pictures, items }) => ({
    ...node,
    name: pictures ? "Figure" : "Paragraph",
    children: items,
  }));
}

function withComponents(node: RenderableTreeNode): RenderableTreeNode {
  if (Array.isArray(node)) return node.map(withComponents) as unknown as RenderableTreeNode;
  if (!Markdoc.Tag.isTag(node)) return node;

  const children: RenderableTreeNode[] = [];
  for (const child of node.children) {
    const mapped = withComponents(child);
    // Розділений абзац повертає кілька вузлів.
    if (Array.isArray(mapped)) children.push(...(mapped as unknown as RenderableTreeNode[]));
    else children.push(mapped);
  }
  if (node.name === "p" && children.some(isPicture)) {
    return splitParagraph(node, children) as unknown as RenderableTreeNode;
  }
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
