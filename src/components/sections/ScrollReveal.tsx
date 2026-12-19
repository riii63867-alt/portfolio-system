"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { easeOut, easeReveal, scrollReveal } from "@/lib/motion";
import { addParallax } from "./parallax";
import { showNow } from "./showNow";

// Після зміни висоти сторінки (картинки, шрифти, перехід між сторінками) позиції
// тригерів треба перерахувати, інакше частина елементів не з'явиться.
let refreshCall: gsap.core.Tween | null = null;
function scheduleRefresh() {
  refreshCall?.kill();
  refreshCall = gsap.delayedCall(0.1, () => ScrollTrigger.refresh());
}

// Старт появи: верх елемента досягає 90% висоти вікна. Для елементів унизу сторінки,
// де такий скрол недосяжний, старт зсуваємо до кінця сторінки з запасом, щоб дробове
// округлення скролу не залишило їх невидимими.
const END_MARGIN = 4;
function revealStart(self: ScrollTrigger) {
  const el = self.trigger as HTMLElement;
  const natural =
    el.getBoundingClientRect().top +
    window.scrollY -
    window.innerHeight * scrollReveal.startAt;
  const max = ScrollTrigger.maxScroll(window);
  // Старт може бути від'ємним: елемент уже у вікні на нульовому скролі, тож появу
  // ловимо одразу, а не чекаємо руху сторінки.
  return Math.min(natural, max - END_MARGIN);
}

// Елемент, що вже з'являвся, позначаємо: при поверненні на сторінку (Next зберігає
// її в DOM) він одразу стоїть видимим і не анімується вдруге.
const isSeen = (el: HTMLElement) => el.hasAttribute("data-revealed");
const markSeen = (...els: Element[]) =>
  els.forEach((el) => el.setAttribute("data-revealed", ""));
// Фото всередині картки чи рядка (контейнер картинки).
const photoOf = (item: HTMLElement) =>
  item.querySelector("img")?.parentElement ?? null;
// Уже показане: стоїть видимим на місці (див. showNow).
const keepShown = (el: HTMLElement) => showNow(el, photoOf(el));

const photoHidden = "inset(0 0 100% 0)";
const photoShown = "inset(0 0 0% 0)";

/**
 * Поява елементів при скролі. Обгортає секцію й анімує позначені елементи:
 * data-reveal="title" (заголовок, по словах), "text" (абзац чи блок),
 * "item" (рядок списку чи картка; сусідні виходять по черзі, фото картки розкривається),
 * "photo" (розкривається згори вниз). Фото рухається за скролом.
 * Кожен елемент з'являється один раз (і не повторюється при поверненні на сторінку). До старту елементи сховані CSS (globals.css).
 * При prefers-reduced-motion лишається лише проявлення (зміна прозорості): без зсуву,
 * розкриття фото й паралаксу.
 */
export function ScrollReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const pick = (name: string) =>
        gsap.utils.toArray<HTMLElement>(`[data-reveal="${name}"]`, root);

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = (el: HTMLElement) => ({
          trigger: el,
          start: revealStart,
          once: true,
        });

        // Заголовки: слова по черзі.
        pick("title").filter(isSeen).forEach(keepShown);
        pick("title").filter((el) => !isSeen(el)).forEach((title) => {
          const split = SplitText.create(title, { type: "words" });
          gsap.from(split.words, {
            opacity: 0,
            yPercent: 50,
            duration: scrollReveal.title.duration,
            ease: easeOut,
            stagger: { amount: scrollReveal.title.stagger },
            scrollTrigger: trigger(title),
            onStart: () => markSeen(title),
            onComplete: () => split.revert(),
          });
        });

        // Абзаци й окремі блоки.
        pick("text").filter(isSeen).forEach((el) => showNow(el));
        pick("text").filter((el) => !isSeen(el)).forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            yPercent: 40,
            duration: scrollReveal.text.duration,
            ease: easeOut,
            clearProps: "opacity,transform",
            onStart: () => markSeen(el),
            scrollTrigger: trigger(el),
          });
        });

        // Окремі фото: розкриваються згори вниз і рухаються за скролом.
        pick("photo").forEach((photo) => {
          if (isSeen(photo)) {
            showNow(photo);
          } else {
            gsap.fromTo(
              photo,
              { opacity: 1, clipPath: photoHidden },
              {
                clipPath: photoShown,
                duration: scrollReveal.photo.duration,
                ease: easeReveal,
                clearProps: "clipPath",
                onStart: () => markSeen(photo),
                scrollTrigger: trigger(photo),
              },
            );
          }
          addParallax(photo);
        });

        // Рядки списків і картки: сусідні виходять по черзі (пачкою).
        const items = pick("item");
        if (items.length > 0) {
          const fresh = items.filter((item) => !isSeen(item));
          items.forEach((item) => {
            const photo = photoOf(item);
            if (photo) addParallax(photo);
            if (isSeen(item)) {
              keepShown(item);
              return;
            }
            // Картки високі, тому зсув малий; рядки списків зсуваємо помітніше.
            gsap.set(item, { opacity: 0, yPercent: photo ? 8 : 40 });
            if (photo) gsap.set(photo, { clipPath: photoHidden });
          });
          if (fresh.length > 0) ScrollTrigger.batch(fresh, {
            start: revealStart,
            once: true,
            onEnter: (batch) => {
              markSeen(...batch);
              gsap.to(batch, {
                opacity: 1,
                yPercent: 0,
                duration: scrollReveal.item.duration,
                ease: easeOut,
                stagger: scrollReveal.item.stagger,
                clearProps: "opacity,transform",
              });
              batch.forEach((item, index) => {
                const photo = photoOf(item as HTMLElement);
                if (!photo) return;
                gsap.to(photo, {
                  clipPath: photoShown,
                  // Фото картки розкривається разом із карткою, за той самий час.
                  duration: scrollReveal.item.duration,
                  ease: easeReveal,
                  delay: index * scrollReveal.item.stagger,
                  clearProps: "clipPath",
                });
              });
            },
          });
        }

        // Початковий стан виставлений, CSS-приховування можна зняти.
        root.setAttribute("data-ready", "");

        const observer = new ResizeObserver(scheduleRefresh);
        observer.observe(document.body);
        return () => observer.disconnect();
      });

      // Reduced motion: тільки проявлення (прозорість) при скролі, без зсуву, по словах,
      // розкриття фото й паралаксу.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const single = [...pick("title"), ...pick("text"), ...pick("photo")];
        single.filter(isSeen).forEach((el) => showNow(el));
        single.filter((el) => !isSeen(el)).forEach((el) => {
          const duration =
            el.dataset.reveal === "title"
              ? scrollReveal.title.duration
              : el.dataset.reveal === "photo"
                ? scrollReveal.photo.duration
                : scrollReveal.text.duration;
          gsap.fromTo(
            el,
            { opacity: 0 },
            {
              opacity: 1,
              duration,
              ease: easeOut,
              clearProps: "opacity",
              onStart: () => markSeen(el),
              scrollTrigger: { trigger: el, start: revealStart, once: true },
            },
          );
        });

        const items = pick("item");
        items.filter(isSeen).forEach((item) => showNow(item));
        const fresh = items.filter((item) => !isSeen(item));
        if (fresh.length > 0) {
          gsap.set(fresh, { opacity: 0 });
          ScrollTrigger.batch(fresh, {
            start: revealStart,
            once: true,
            onEnter: (batch) => {
              markSeen(...batch);
              gsap.to(batch, {
                opacity: 1,
                duration: scrollReveal.item.duration,
                ease: easeOut,
                stagger: scrollReveal.item.stagger,
                clearProps: "opacity",
              });
            },
          });
        }

        root.setAttribute("data-ready", "");

        const observer = new ResizeObserver(scheduleRefresh);
        observer.observe(document.body);
        return () => observer.disconnect();
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} data-reveal-root className="contents">
      {children}
    </div>
  );
}
