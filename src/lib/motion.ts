// Спільні значення руху для GSAP-анімацій (секунди, easing). Нові анімації беруть їх звідси.

/** Easing появи: швидкий старт, м'яка зупинка. */
export const easeOut = "power3.out";
/** Easing розкриття фото. */
export const easeReveal = "power2.inOut";

/** Увесь вихід першого екрана не довший за цю межу. */
export const introMaxDuration = 1.5;

/** Тривалості й розкид затримок окремих елементів входу. */
export const intro = {
  title: { duration: 0.5, stagger: 0.3, at: 0 },
  text: { duration: 0.5, stagger: 0.15, at: 0.3 },
  actions: { duration: 0.5, stagger: 0.15, at: 0.55 },
  photo: { duration: 1, at: 0 },
} as const;

/** Поява при скролі (ScrollReveal): одна поява 0,5–0,8 с, кожен елемент один раз. */
export const scrollReveal = {
  /** Слова заголовка: тривалість слова й загальний розкид. */
  title: { duration: 0.6, stagger: 0.2 },
  /** Абзаци й окремі блоки. */
  text: { duration: 0.65 },
  /** Рядки списків і картки: тривалість і крок між сусідніми. */
  item: { duration: 0.5, stagger: 0.08 },
  /** Розкриття фото згори вниз. */
  photo: { duration: 0.8 },
  /** Коли тригер спрацьовує: верх елемента на цій частці висоти вікна зверху. */
  startAt: 0.9,
} as const;

/** Рух фото за скролом: зсув у відсотках висоти й запас масштабу, щоб не було щілин. */
export const parallax = { shift: 4, scale: 1.1 } as const;
