"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { addParallax } from "./parallax";
import { showNow } from "./showNow";
import { easeOut, easeReveal, intro, introMaxDuration } from "@/lib/motion";

/**
 * Вихід першого екрана сторінки. Обгортає секцію й анімує елементи з позначками:
 * data-intro="title" (заголовок, по словах), "text" (абзаци), "actions" (кнопки;
 * дочірні елементи по черзі), "photo" (розкривається згори вниз).
 * Немає якогось елемента, його просто пропускаємо.
 * До старту елементи сховані CSS (globals.css), тому екран не блимає.
 * При prefers-reduced-motion лишається лише проявлення (зміна прозорості): без зсуву,
 * розкриття фото й паралаксу.
 */
export function IntroReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const pick = (name: string) =>
        gsap.utils.toArray<HTMLElement>(`[data-intro="${name}"]`, root);

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Вхід уже відіграв (повернення на сторінку, яку Next зберігає в DOM):
        // нічого не ховаємо й не граємо вдруге, лише повертаємо рух фото за скролом.
        if (root.hasAttribute("data-played")) {
          root.querySelectorAll<HTMLElement>("[data-intro]").forEach((el) => {
            showNow(el, ...Array.from(el.children));
          });
          root
            .querySelectorAll<HTMLElement>("[data-parallax]")
            .forEach((el) => addParallax(el));
          root.setAttribute("data-ready", "");
          return;
        }

        const tl = gsap.timeline({
          defaults: { ease: easeOut },
          onStart: () => root.setAttribute("data-played", ""),
        });

        // Заголовок: слова з'являються по черзі.
        pick("title").forEach((title) => {
          const split = SplitText.create(title, { type: "words" });
          tl.from(
            split.words,
            {
              opacity: 0,
              yPercent: 40,
              duration: intro.title.duration,
              stagger: { amount: intro.title.stagger },
            },
            intro.title.at,
          );
          tl.eventCallback("onComplete", () => split.revert());
        });

        // Абзаци.
        const texts = pick("text");
        if (texts.length > 0) {
          tl.from(
            texts,
            {
              opacity: 0,
              yPercent: 30,
              duration: intro.text.duration,
              stagger: { amount: intro.text.stagger },
            },
            intro.text.at,
          );
        }

        // Кнопки: блок трохи піднімається, самі кнопки з'являються по черзі.
        // Рух кнопок окремо не задаємо: вони нахилені через transform.
        pick("actions").forEach((actions) => {
          // У кнопок є CSS-перехід на opacity (hover): він ламає покадрову
          // анімацію GSAP і кнопки лишаються прозорими. На час входу вимикаємо
          // перехід, а після входу повертаємо його класам.
          const buttons = Array.from(actions.children);
          gsap.set(buttons, { transition: "none" });
          tl.from(
            actions,
            {
              yPercent: 30,
              duration: intro.actions.duration,
              clearProps: "transform",
            },
            intro.actions.at,
          );
          tl.fromTo(
            buttons,
            { opacity: 0 },
            {
              opacity: 1,
              duration: intro.actions.duration,
              stagger: { amount: intro.actions.stagger },
              clearProps: "opacity,transition",
            },
            intro.actions.at,
          );
        });

        // Фото: розкривається згори вниз.
        pick("photo").forEach((photo) => {
          tl.fromTo(
            photo,
            { opacity: 1, clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: intro.photo.duration,
              ease: easeReveal,
              clearProps: "clipPath",
            },
            intro.photo.at,
          );
        });

        // Фото першого екрана після входу трохи рухається за скролом.
        root
          .querySelectorAll<HTMLElement>("[data-parallax]")
          .forEach((el) => addParallax(el));

        // Страховка: увесь вихід не довший за межу.
        if (tl.duration() > introMaxDuration) tl.duration(introMaxDuration);

        // Початковий стан уже виставлений, CSS-приховування можна зняти.
        root.setAttribute("data-ready", "");
      });

      // Reduced motion: тільки проявлення (прозорість), без зсуву, розкриття фото й паралаксу.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (root.hasAttribute("data-played")) {
          root.querySelectorAll<HTMLElement>("[data-intro]").forEach((el) => {
            showNow(el, ...Array.from(el.children));
          });
          root.setAttribute("data-ready", "");
          return;
        }

        const tl = gsap.timeline({
          defaults: { ease: easeOut },
          onStart: () => root.setAttribute("data-played", ""),
        });
        const fade = (
          targets: gsap.TweenTarget,
          { duration, stagger, at }: { duration: number; stagger?: number; at: number },
        ) =>
          tl.fromTo(
            targets,
            { opacity: 0 },
            {
              opacity: 1,
              duration,
              stagger: stagger ? { amount: stagger } : 0,
              clearProps: "opacity,transition",
            },
            at,
          );

        const buttons = pick("actions").flatMap((a) => Array.from(a.children));
        // CSS-перехід на opacity у кнопок ламає покадрову анімацію (див. вище).
        gsap.set(buttons, { transition: "none" });

        if (pick("title").length) fade(pick("title"), intro.title);
        if (pick("text").length) fade(pick("text"), intro.text);
        if (buttons.length) fade(buttons, intro.actions);
        if (pick("photo").length) fade(pick("photo"), intro.photo);

        if (tl.duration() > introMaxDuration) tl.duration(introMaxDuration);
        root.setAttribute("data-ready", "");
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} data-intro-root className="contents">
      {children}
    </div>
  );
}
