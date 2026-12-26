"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { easeOut, easeReveal, scrollReveal } from "@/lib/motion";
import { addParallax } from "./parallax";
import { showNow } from "./showNow";

// Після зміни висоти сторінки (картинки, шрифти, перехід між сторінками) позиції
// тригерів паралакса треба перерахувати.
let refreshCall: gsap.core.Tween | null = null;
function scheduleRefresh() {
  refreshCall?.kill();
  refreshCall = gsap.delayedCall(0.1, () => ScrollTrigger.refresh());
}

// Коли елемент «настав»: його верх досяг 90% висоти вікна, а в кінці сторінки (далі
// скролити нікуди) показуємо все, що ще не з'явилось. Рахуємо за живою геометрією при
// кожному скролі, а не за заздалегідь порахованим стартом ScrollTrigger: той застарівав,
// коли висота сторінки змінювалась після перерахунку (футер головної лишався прозорим).
const END_MARGIN = 4;
const atPageEnd = () =>
  window.scrollY + window.innerHeight >=
  document.documentElement.scrollHeight - END_MARGIN;
const isDue = (el: HTMLElement, pageEnd: boolean) => {
  const rect = el.getBoundingClientRect();
  // Елемент без розмірів (прихована сторінка) не чіпаємо.
  if (rect.width === 0 && rect.height === 0) return false;
  return pageEnd || rect.top <= window.innerHeight * scrollReveal.startAt;
};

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

/** Елемент, що чекає своєї появи, і дія, яка його показує. */
type Pending = { el: HTMLElement; play: () => void };

/**
 * Стежить за скролом, розкладом і шрифтами та показує елементи, коли вони «настали»
 * (див. isDue). Поодинокі елементи йдуть по одному, рядки й картки, що настали
 * разом, пачкою (`playItems`). Повертає прибирання слухачів.
 */
function watchReveals(
  singles: Pending[],
  items: HTMLElement[],
  playItems: (batch: HTMLElement[]) => void,
) {
  const check = () => {
    if (singles.length === 0 && items.length === 0) return;
    const pageEnd = atPageEnd();
    for (const entry of singles.filter((s) => isDue(s.el, pageEnd))) {
      singles.splice(singles.indexOf(entry), 1);
      entry.play();
    }
    const due = items.filter((el) => isDue(el, pageEnd));
    if (due.length > 0) {
      due.forEach((el) => items.splice(items.indexOf(el), 1));
      playItems(due);
    }
  };

  // Висота сторінки може змінитись пізніше (картинки, шрифти): перераховуємо паралакс
  // і перевіряємо, чи не настав час для нових елементів.
  const observer = new ResizeObserver(() => {
    scheduleRefresh();
    check();
  });
  observer.observe(document.body);
  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("resize", check);
  window.addEventListener("load", check);
  document.fonts?.ready.then(check);
  check();

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", check);
    window.removeEventListener("resize", check);
    window.removeEventListener("load", check);
  };
}

/**
 * Поява елементів при скролі. Обгортає секцію й анімує позначені елементи:
 * data-reveal="title" (заголовок, по словах), "text" (абзац чи блок),
 * "item" (рядок списку чи картка; сусідні виходять по черзі, фото картки розкривається),
 * "photo" (розкривається згори вниз, без паралакса). Фото в картках "item" рухаються за скролом.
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
        const singles: Pending[] = [];

        // Заголовки: слова по черзі.
        pick("title").filter(isSeen).forEach(keepShown);
        pick("title").filter((el) => !isSeen(el)).forEach((title) => {
          const split = SplitText.create(title, { type: "words" });
          const tween = gsap.from(split.words, {
            opacity: 0,
            yPercent: 50,
            duration: scrollReveal.title.duration,
            ease: easeOut,
            stagger: { amount: scrollReveal.title.stagger },
            paused: true,
            onComplete: () => split.revert(),
          });
          singles.push({ el: title, play: () => (markSeen(title), tween.play()) });
        });

        // Абзаци й окремі блоки.
        pick("text").filter(isSeen).forEach((el) => showNow(el));
        pick("text").filter((el) => !isSeen(el)).forEach((el) => {
          const tween = gsap.from(el, {
            opacity: 0,
            yPercent: 40,
            duration: scrollReveal.text.duration,
            ease: easeOut,
            clearProps: "opacity,transform",
            paused: true,
          });
          singles.push({ el, play: () => (markSeen(el), tween.play()) });
        });

        // Окремі фото: лише розкриваються згори вниз, без паралакса, щоб було видно цілком.
        pick("photo").forEach((photo) => {
          if (isSeen(photo)) {
            showNow(photo);
          } else {
            const tween = gsap.fromTo(
              photo,
              { opacity: 1, clipPath: photoHidden },
              {
                clipPath: photoShown,
                duration: scrollReveal.photo.duration,
                ease: easeReveal,
                clearProps: "clipPath",
                paused: true,
              },
            );
            singles.push({ el: photo, play: () => (markSeen(photo), tween.play()) });
          }
        });

        // Рядки списків і картки: сусідні виходять по черзі (пачкою).
        const fresh: HTMLElement[] = [];
        pick("item").forEach((item) => {
          const photo = photoOf(item);
          if (photo) addParallax(photo);
          if (isSeen(item)) {
            keepShown(item);
            return;
          }
          // Картки високі, тому зсув малий; рядки списків зсуваємо помітніше.
          gsap.set(item, { opacity: 0, yPercent: photo ? 8 : 40 });
          if (photo) gsap.set(photo, { clipPath: photoHidden });
          fresh.push(item);
        });
        const playItems = (batch: HTMLElement[]) => {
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
            const photo = photoOf(item);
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
        };

        // Початковий стан виставлений, CSS-приховування можна зняти.
        root.setAttribute("data-ready", "");
        return watchReveals(singles, fresh, playItems);
      });

      // Reduced motion: тільки проявлення (прозорість) при скролі, без зсуву, по словах,
      // розкриття фото й паралаксу.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const single = [...pick("title"), ...pick("text"), ...pick("photo")];
        single.filter(isSeen).forEach((el) => showNow(el));
        const singles: Pending[] = single
          .filter((el) => !isSeen(el))
          .map((el) => {
            const duration =
              el.dataset.reveal === "title"
                ? scrollReveal.title.duration
                : el.dataset.reveal === "photo"
                  ? scrollReveal.photo.duration
                  : scrollReveal.text.duration;
            const tween = gsap.fromTo(
              el,
              { opacity: 0 },
              {
                opacity: 1,
                duration,
                ease: easeOut,
                clearProps: "opacity",
                paused: true,
              },
            );
            return { el, play: () => (markSeen(el), tween.play()) };
          });

        const items = pick("item");
        items.filter(isSeen).forEach((item) => showNow(item));
        const fresh = items.filter((item) => !isSeen(item));
        if (fresh.length > 0) gsap.set(fresh, { opacity: 0 });
        const playItems = (batch: HTMLElement[]) => {
          markSeen(...batch);
          gsap.to(batch, {
            opacity: 1,
            duration: scrollReveal.item.duration,
            ease: easeOut,
            stagger: scrollReveal.item.stagger,
            clearProps: "opacity",
          });
        };

        root.setAttribute("data-ready", "");
        return watchReveals(singles, fresh, playItems);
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
