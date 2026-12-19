import { ViewTransition, type ReactNode } from "react";

// Перехід між сторінками сайту: легке перетікання (crossfade) вмісту. Шаблон
// створюється заново на кожній навігації, тож React бачить вихід старої сторінки
// й вхід нової та запускає переходи браузера (View Transitions API). Налаштувань
// у next.config не потрібно. Адмінка має власний кореневий layout і сюди не
// потрапляє. Тривалість і easing задає globals.css.
export default function SiteTemplate({ children }: { children: ReactNode }) {
  return <ViewTransition>{children}</ViewTransition>;
}
