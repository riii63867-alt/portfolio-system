@AGENTS.md

# portfolio-system

Сайт-портфоліо UI/UX дизайнера Roman Andrushchenko з власною дизайн-системою. Сайт українською. Структура й зміст сторінок описані в [plan.md](plan.md).

## Стек і команди

- Next.js (App Router), React, TypeScript, Tailwind CSS v4, Storybook.
- Код у `src/`, псевдонім імпорту `@/*`. Node.js 20 або новіший.
- Сторінки сайту: `src/app/(site)`, адмінка: `src/app/(admin)`. Компоненти: `src/components`. Картинки компонентів: `src/assets` (імпортуються в код).
- Налаштування Storybook: `.storybook`. Сторінка токенів: `src/stories/Tokens.mdx`.

| Що | Команда | Адреса |
| --- | --- | --- |
| Сайт у розробці | `npm run dev` | http://localhost:3000 |
| Збірка сайту | `npm run build` | |
| Storybook | `npm run storybook` | http://localhost:6006 |
| Лінт | `npm run lint` | |
| Перевірка типів | `npx tsc --noEmit` | |

Після змін у `@theme` перезапусти dev-сервер і Storybook: інакше нові токени можуть не підхопитись.

## Токени

Оголошені в блоці `@theme` у `src/app/globals.css`, шрифти підключені в `src/app/fonts.ts`. Це єдине джерело значень. Назви за роллю, не за кольором. Стандартні кольори, розміри тексту, радіуси й контейнери Tailwind скинуто, тож інших класів цих груп немає (невідомий клас Tailwind мовчки нічого не робить).

- Кольори (`bg-*`, `text-*`, `border-*`, `outline-*`): `canvas`, `surface`, `line`, `accent`, `accent-alt`, `ink`, `ink-muted`, `danger`. Текст на жовтій кнопці: `text-canvas`.
- Шрифти: `font-display` (Unbounded, ваги 600 і 700), `font-sans` (Inter, ваги 400 і 500).
- Розміри тексту (з висотою рядка, трекінгом і жирністю): `text-caption`, `text-body`, `text-label`, `text-button`, `text-lead`, `text-heading`. `lead` і `heading` ставимо разом із `font-display`. Логотип: `font-display text-lead font-bold`.
- Радіуси: `rounded-control`, `rounded-card`. Обидва `0px`.
- Світіння: `shadow-glow` (0 0 16px, без зсуву), колір і прозорість — класом кольору тіні з токенів: `shadow-glow shadow-accent/50`; зараз ніде не вжито. Неонове світіння: утиліта `neon-glow` у `globals.css` (два шари `box-shadow`: вузький яскравий 8 px і ширший прозоріший 24 px, розміри зі шкали відступів 2 і 6), колір за замовчуванням `accent-alt`, `neon-accent` на тому ж елементі робить його жовтим (`accent`). Вживається на hover і focus-visible карток `WorkCard` і всіх `Button` (стан у самому компоненті; primary: жовті межа й світіння, блакитна заливка; secondary: блакитні). Рамку (`border-width`), розмір і нахил не змінює.
- Стани (hover, focus, натискання): клас `transition-state` (утиліта в `globals.css`, 200 мс: колір, заливка, межа, контур, тінь, `scale`; без `opacity`, бо нею керує GSAP; без переходу при reduced motion). Стиск при натисканні лише через `scale-*` (окрема властивість `scale`), не через `transform`, щоб не затирати `skew-brand`; пишемо його з `motion-safe:` (`motion-safe:active:scale-95`), бо при reduced motion стискання й будь-яке збільшення (hover) прибираємо зовсім, а кольорові стани (колір, рамка, неонове світіння) лишаємо. Не ставимо Tailwind-клас `transition` на елементи, які анімує GSAP.
- Скіс: кут задає токен `--skew-angle` (6deg), інших значень нахилу не пишемо. `skew-brand` нахиляє блок, `skew-brand-upright` повертає вміст у вертикаль (так зроблена кнопка `Button`); `skew-panel` малює паралелограм із кантом `accent` позаду рівного вмісту (панель мобільного меню).
- Пропорції: `aspect-cover` (13 / 7). Стандартні пропорції Tailwind лишаються.
- Ширина тексту: `max-w-text`, для абзаців, щоб рядок не був задовгим. `max-w-prose` не використовуємо: він не з токенів.
- Розкладка, лише для сторінок, не для компонентів: `max-w-page` (1280px) і `--spacing-section` (120px, класи на кшталт `mt-section`).
- Відступи окремо не оголошені: беремо тільки числа Tailwind 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px), наприклад `p-4`.

### Правило «лише токени»

- Заборонено: hex, rgb і hsl; значення в px і rem у класах і стилях; довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`); `style=` з розмірами чи кольорами.
- Заборонено: стандартні палітри й розміри Tailwind (`bg-blue-600`, `text-white`, `bg-black`, `text-sm`, `rounded-lg`, `max-w-3xl`) і відступи поза 2, 3, 4, 6, 8.
- Hex і px можуть бути тільки в `@theme` і всередині файлів-картинок.
- Потрібного елемента немає в системі: не вигадуй його, а перелічи, чого бракує, і запитай мене. Токени в `@theme` змінюй лише за моєю згодою.
- Змінив токен чи компонент: оновлюй історію Storybook, Docs і цей файл.

## Компоненти

Кожен компонент має одну історію `Components/<Назва>` з Controls і сторінку Docs (параметри, стани, токени, коли використовувати, приклад коду). Окремих історій по станах немає. Вузьку версію дивимось через Viewport у тулбарі Storybook.

- `Button` (`src/components/Button.tsx`): кнопка дії. `variant`: `primary` (заливка `accent`) або `secondary` (заливка `canvas`, рамка й текст `accent`). Стани: default, hover і focus-visible (неонове світіння `neon-glow`: primary з блакитною заливкою, жовтими межею й світінням; secondary з блакитними межею й світінням; закладено в самому `Button`, окремих класів на сторінках нема; не діють на кнопку, вимкнену через `<fieldset disabled>`), focus ще й контур `accent-alt`, active (натискання: `motion-safe:active:scale-95`, при reduced motion стиску немає), disabled (`disabled` з `disabledReason`, через `aria-disabled`). Це `<button>`, посилань усередину не вкладати.
- `WorkCard` (`src/components/WorkCard`): картка роботи: обкладинка `aspect-cover`, назва, опис, за потреби `workRole` (рядок «Роль: …»), `tags` і `year`; `headingLevel` 2 або 3. Уся картка є одним посиланням. Стани: default, hover (рамка й назва `accent-alt`, тонка рамка 1 px і неонове світіння `neon-glow` з двох шарів `box-shadow`, без зміни розміру), focus (так само, плюс контур), active (`motion-safe:active:scale-98`, при reduced motion стиску немає), disabled (робота без кейсу, потрібен `disabledReason`).
- `Navigation` (`src/components/Navigation`): навігація сайту. Пропси `brand` (ім'я зліва → `/`), `items` (`{ label, href }`) і `label`. Клієнтський файл (`'use client'` лише в ньому): поточну сторінку бере з `usePathname`, активному пункту ставить `accent-alt` і `aria-current="page"` (адреси з якорем, як `/#cases`, активними не стають); переходи через `Link`. Стани пункту: default, hover (літери `accent-alt` і світіння `neon-text-alt`, без рамки), focus-visible (те саме плюс підкреслення `text-decoration` 2 px з `underline-offset-4`, без переходу; `outline` у пунктів меню прибрано за рішенням Романа, його замінюють підкреслення й світіння), active (`accent-alt` зі світінням `neon-text-soft`). Ім'я-логотип завжди `accent` на всіх сторінках, без `aria-current` і без стану active («ти тут» показує лише меню); на hover і focus: жовті літери й неонове світіння `neon-text` (утиліта в `globals.css`, два шари `text-shadow`, на зовнішньому легкий відблиск `accent-alt`), контур фокуса видно одразу. Від 1024 пункти в рядок; на 375 і 768 справа кнопка «Меню» (`Button` secondary; disclosure: `aria-expanded`, `aria-controls`, закрите меню має `display: none` (клас `hidden`; атрибут `hidden` не годиться: Tailwind робить його `!important`), без `role="menu"`), список відкривається поверх сторінки. Escape повертає фокус на кнопку; меню закривається при зміні адреси й після натискання будь-якого пункту. Поле кнопки й пунктів не менше 44×44 px. Історії в Storybook: `appDirectory: true`, `navigation.pathname` для `/`, `/about`, `/contact`, `MenuClosed`, `MenuOpen`.
- `Field` (`src/components/Field`): поле форми з міткою над ним, `type` `text`/`email` або `multiline`, `hint`, `error`. Стани: default, hover (межа `accent-alt`), focus (контур і межа `accent-alt`), заповнене, помилка (`danger`, `aria-invalid`); `required` не ставить, на `<form>` потрібен `noValidate`.
- `TextLink` (`src/components/TextLink`): текстове посилання (`href`, `children`, `external` для нової вкладки, `standalone` для окремого посилання не в реченні: зона натискання від 44 px). Стани: default (`accent`, підкреслення 1 px), hover (`accent-alt` і світіння `neon-text-alt`), focus-visible (те саме світіння, підкреслення 2 px, без `outline` за рішенням Романа); перехід 200 мс, розкладка не змінюється. Усі текстові посилання сторінок і футера йдуть через `TextLink`.

Головна сторінка (`src/app/(site)/page.tsx`) складається з секцій і збирається лише з цих компонентів і токенів. Кнопки героя в `src/components/sections/HeroActions.tsx` (клієнтський файл для переходу по якорях). Адреси меню: `/work`, `/about`, `/contact`. Секція `Cases` на головній бере опубліковані кейси з `getWorks()` і веде на `/work/<slug>`.

## Форма заявки

- Секція `#contacts`: форма в `src/components/sections/ContactForm.tsx`, серверна функція (Server Action) `sendContact` у `src/components/sections/contactAction.ts`.
- Після перевірки полів і пастки для ботів лист надсилається через Resend (`resend.emails.send()`), простим текстом. Клієнт `Resend` створюється всередині серверної функції, не на рівні файлу.
- Від повторної відправки два захисти: на клієнті `sendingRef` ігнорує друге натискання до відповіді сервера; на кожну спробу форма створює ключ ідемпотентності (приховане поле `idempotency_key`), який іде в Resend другим аргументом `send()`.
- Ключ — у `RESEND_API_KEY`, адреса отримувача — в `CONTACT_EMAIL`. Обидві змінні задані в `.env.local` і на Vercel; у код, на сторінку й у логи їх не пишемо. Це про ключ і адресу отримувача форми. Публічну пошту для зв'язку (andrushchenko.studio@gmail.com) за рішенням Романа зберігаємо в коді й показуємо лише на `/contact`; у футері, на головній і в тексті збою форми її немає.
- Файли `.env*` не читаємо.
- Відправник `onboarding@resend.dev` — тестовий: Resend доставляє такі листи лише на пошту власника акаунта Resend.
- Будь-який збій: форма лишається із введеним, над нею повідомлення з таблиці текстів у `docs/homepage.md`, причина — в `console.error` на сервері без ключа й адрес.

## CMS (Keystatic)

- Конфіг: `keystatic.config.ts` у корені. У продакшені (`NODE_ENV=production`) — GitHub-режим для `riii63867-alt/portfolio-system`, збереження йдуть одразу в `main`, без гілок. У розробці за замовчуванням локальний режим (адмінка пише файли прямо в проєкт). Щоб локально увімкнути GitHub-режим (потрібно один раз, щоб створити GitHub App з екрана налаштування Keystatic): `NEXT_PUBLIC_KEYSTATIC_GITHUB=1` при запуску `npm run dev`, адмінку відкривати на http://127.0.0.1:3000/keystatic (`allowedDevOrigins` у `next.config.ts`).
- Змінні для GitHub-режиму (значення не показуємо): `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`; їх треба додати і в `.env.local`, і на Vercel. Обробник API створюється на першому запиті (`src/app/api/keystatic/[...params]/route.ts`), тому збірка проходить і без них.
- Адмінка: http://localhost:3000/keystatic, англійською. API: `src/app/api/keystatic/[...params]/route.ts`.
- Кейси (колекція `work`): `src/content/work/<slug>/index.mdoc` (окрема тека на кейс). Поля, їхні підписи й підказки — в конфігу. Виводяться на `/work` і `/work/<slug>` (див. нижче).
- Картинки кейсів (обкладинка, картинка для шерингу, картинки в тексті): `public/images/work/<slug>/`. Теку зі slug Keystatic додає сам, у шляхах конфігу її не пишемо.
- Кореневих layout два, через route groups: `src/app/(site)/layout.tsx` (сайт) і `src/app/(admin)/layout.tsx` (адмінка, без стилів, шапки й футера сайту). Спільного `src/app/layout.tsx` немає, тому 404 невідомих адрес — `src/app/global-not-found.tsx` (прапорець `experimental.globalNotFound`).

## Превʼю чернеток

- Кнопка Preview в адмінці (`previewUrl` колекції `work`) веде на `/preview/start?slug=<slug>`: маршрут перевіряє, що токен із cookie `keystatic-gh-access-token` має право запису в репозиторій, вмикає Draft Mode і відкриває `/work/<slug>`. Локальний режим перевірки не потребує.
- У превʼю кейси читаються з `main` на GitHub (ще до деплою), без кешу, разом із чернетками; картинки йдуть через `/preview/images/work/…`. Плашку «Режим превʼю» з кнопкою «Вийти з превʼю» додає layout сайту (`src/components/sections/PreviewBanner.tsx`).
- Токен читає лише `src/lib/preview.ts`: його не логуємо, не кешуємо, не передаємо в клієнтські компоненти й у функції з `use cache`. Окремого токена GitHub не заводимо.

## Сторінки кейсів

- `/work` (`src/app/(site)/work/page.tsx`): картки `WorkCard` опублікованих кейсів, порядок за `order`. `/work/<slug>`: обкладинка, назва, роль, рік, теги, текст (`src/components/sections/CaseBody.tsx`), блок «Інші роботи» (усі опубліковані кейси, крім поточного; без них блок не виводиться), посилання «← Усі роботи».
- Дані читає лише `src/lib/work.ts` (Keystatic Reader, `use cache`); чернетки (`draft`) відсіюються там (крім режиму превʼю). `generateStaticParams` бере `getPublishedWorks()`.
- Усі опубліковані кейси генеруються під час збірки. `ensureStatic = "navigation"` потрібен, щоб чернетка й невідома адреса віддавали саме 404 (`src/app/(site)/not-found.tsx`).
- Повні адреси Open Graph беруться з `metadataBase` у layout сайту. Sitemap на сайті немає.
- SEO кожної сторінки задає `pageMetadata()` з `src/lib/seo.ts` (title, description, Open Graph). Нова сторінка має викликати її, бо `openGraph` з layout не зливається. Спільна картинка для шерингу: `public/og-default.png` (1200×630); кейс бере свій `ogImage`, а без нього спільну.

## Анімації (GSAP)

- Для всіх анімацій використовуємо GSAP: пакети `gsap` і `@gsap/react`. Інших бібліотек анімацій (Framer Motion тощо) не додаємо.
- `src/lib/gsap.ts`: єдине місце, де реєструються плагіни (`useGSAP`, `ScrollTrigger`). `gsap`, `ScrollTrigger` і `useGSAP` імпортуємо лише звідси. Файл — для клієнтських компонентів.
- Анімації пишемо в клієнтських компонентах (`'use client'`) через хук `useGSAP` зі `scope` (ref контейнера): очищення при демонтажі він робить сам. `useEffect` для GSAP не використовуємо.
- Рух має поважати `prefers-reduced-motion`: через `gsap.matchMedia()` (гілки `no-preference` і `reduce`). Правило при `reduce`: **прибираємо** переміщення (зсув, `x`/`y`/`yPercent`), масштаб (зокрема стискання кнопки й збільшення картки), розкриття фото (`clip-path`), малювання ліній (SVG) і паралакс. **Лишаємо** проявлення (зміну прозорості, 200–800 мс з тими ж значеннями з `motion.ts`) і crossfade між сторінками. Нова анімація: спершу опиши, що з цього лишається при `reduce`; `duration: 0` замість цього не ставимо. Контент не повинен ховатись, якщо JavaScript не спрацював.
- Тривалості, затримки й easing не вигадуємо щоразу: беремо спільні значення з `src/lib/motion.ts`. Токени `@theme` без моєї згоди не змінюємо.
- Спільні значення руху (easing, тривалості входу, межа 1,5 с) — у `src/lib/motion.ts`.
- Вхід першого екрана: `src/components/sections/IntroReveal.tsx` (клієнтська обгортка, GSAP `SplitText` для слів заголовка). Обгортає секцію першого екрана на кожній сторінці (Hero, AboutIntro, ContactIntro, `/work`, `/work/<slug>`, 404). Елементи позначаємо `data-intro`: `title` (по словах), `text` (абзаци), `actions` (кнопки по черзі), `photo` (розкривається згори вниз). Немає елемента, його пропускаємо. Увесь вихід до 1,5 с.
- Щоб екран не блимав, до старту позначені елементи сховані CSS у `globals.css` (`[data-intro-root]:not([data-ready])`), а `IntroReveal` знімає це після виставлення початкового стану. При `reduce` `IntroReveal` лише проявляє елементи прозорістю (без зсуву, по словах, розкриття фото); фото тоді ховає лише `opacity`, без `clip-path`. Вимкнений JavaScript (`<noscript>` у layout сайту) показує все одразу, а якщо скрипт не стартував, елементи з'являться через 2 с.
- Поява при скролі: `src/components/sections/ScrollReveal.tsx` (клієнтська обгортка, GSAP-анімації, момент появи за живою геометрією). Кожна секція нижче першого екрана обгортає себе в `ScrollReveal`, на `/work` і `/work/<slug>` обгортки стоять у сторінках, у футері — у `Footer.tsx`. Елементи позначаємо `data-reveal`: `title` (заголовок по словах), `text` (абзац чи блок), `item` (рядок списку чи картка: сусідні виходять по черзі; фото всередині картки розкривається), `photo` (окреме фото розкривається згори вниз). Одна поява 0,5–0,8 с, кожен елемент один раз. Значення — `scrollReveal` у `src/lib/motion.ts`. Нова секція чи сторінка: обгорни в `ScrollReveal` і познач елементи, інакше вона з'явиться без руху.
- Фото трохи рухаються за скролом (`addParallax` у `src/components/sections/parallax.ts`, значення `parallax` у `motion.ts`): картинка зсувається всередині контейнера з `overflow-hidden`. Фото першого екрана позначаємо `data-parallax`. У картках `WorkCard` картинку знаходимо як `img` усередині елемента `item`.
- Коли елемент «настав», рахує `isDue` у `ScrollReveal.tsx` за живою геометрією (`getBoundingClientRect`): верх елемента на 90% висоти вікна, а в кінці сторінки (`atPageEnd`) показуємо все, що ще не з'явилось. Перевірка йде при кожному скролі, `resize`, `load`, після завантаження шрифтів і при зміні розміру `body` (`watchReveals`). Заздалегідь порахованих стартів `ScrollTrigger` для появи немає: раніше старт футера головної рахувався як «максимум скролу − 4» і застарівав, коли висота сторінки стискалась після перерахунку (2729 → 2713 px), тож футер лишався прозорим. `ScrollTrigger` лишився лише для паралакса (`addParallax`); після зміни висоти сторінки його позиції перераховуються (`ResizeObserver`). CSS-приховування для `data-reveal` у `globals.css` має ті самі запасні шляхи, що й вхід (без JS, 4 с). При `reduce` `ScrollReveal` теж лише проявляє елементи прозорістю при скролі, без зсуву, розкриття фото й паралаксу.
- У `Markdoc` текст кейсу (`CaseBody.tsx`) абзаци, заголовки, пункти списків і картинки вже позначені. Абзац лише з картинок рендериться як `div` (`Figure`), а обгортка фото — `span`, щоб не вкладати блок у `<p>`.
- Повернення на сторінку: Next зберігає відвідані сторінки в DOM і перезапускає ефекти, тому вже показані елементи не можна ховати й анімувати знову. `ScrollReveal` позначає елемент `data-revealed` у момент появи, `IntroReveal` позначає корінь `data-played`; при повторному запуску такі елементи лишаються видимими на місці. Парралакс при цьому відновлюється. Важливо: при приховуванні сторінки GSAP відкочує твіни до стартового (прозорого) стану, тому показані елементи після повернення треба очистити звичайним DOM (`showNow` у `src/components/sections/showNow.ts`), а не GSAP: інакше блоки лишаються невидимими. Нові анімації появи мають так само пропускати вже показане.
- Кнопки нахилені через `transform`, тож їм рух не задаємо (лише `opacity`); зсув іде на блок-обгортку.
- Перехід між сторінками: `src/app/(site)/template.tsx` обгортає сторінку в `<ViewTransition>` з React (View Transitions API), це простий crossfade 200 мс лише зміною прозорості, без руху; налаштувань у `next.config` не потрібно (з Next 16.3 прапорця `viewTransition` немає). Стилі `::view-transition-*` у кінці `globals.css`; при `prefers-reduced-motion: reduce` він лишається тими самими 200 мс, лише вимкнена анімація зсуву й масштабу знімків (`::view-transition-group`). Адмінка має свій кореневий layout, перехід її не торкається. Без підтримки браузера (старі Firefox і Safari) сторінка просто змінюється одразу.
- Скіли GSAP лежать у `.claude/skills/gsap-*`: перед написанням анімацій дивись відповідний.

## Правила

- Ширини курсу → префікси Tailwind: 375 — без префікса, 768 — `md:`, 1024 — `lg:`, 1440 — `xl:` (діє від 1280). `sm:` і `2xl:` не використовуємо.
- Секції сторінки — у `src/components/sections/`, це не компоненти системи, історій у Storybook вони не потребують. Історія потрібна лише новим або зміненим компонентам системи.

- Шапка і футер — лише в [src/app/(site)/layout.tsx](<src/app/(site)/layout.tsx>), сторінки їх не повторюють. Якорі в них пишемо з `/` (`/#cases`). Футер має посилання на `/about`, `/contact` і Behance (зона кожного від 44 px заввишки, не менше 24).

## Доступність

- Контраст: звичайний текст не менший за 4.5:1; межа поля й кнопки без заливки та кільце фокуса не менші за 3:1 (межа: `ink-muted`, не `line`). Звіряти у WebAIM Contrast Checker.
- Фокус завжди видно: кільце `accent-alt`, `focus-visible:outline-2`, контраст ≥3:1. Не прибирай `outline`.
- Вимкнені елементи: `aria-disabled="true"` замість `disabled`, щоб вони лишалися у фокусі з клавіатури; причина видима й зв'язана через `aria-describedby`. Дія вимкненого елемента не спрацьовує.
- Навігація: `<nav aria-label>`, список `<ul>`, активний пункт `aria-current="page"`.
- Одна `<h1>` на сторінку, заголовки по порядку. Картинкам пиши змістовний `alt`.
- Перевіряй клавіатуру (Tab, Escape, Enter) і вузький екран без горизонтального скролу. Панель Accessibility у Storybook не має показувати нових Violations.

## Робота з Git

- Уся робота йде в гілці `main`. Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт у продакшн (Vercel). Перед пушем питай мене й чекай моє «так». Коміти без пушу роби вільно, коли я прошу.
- Перед комітом: `npx tsc --noEmit`, `npm run lint`, при змінах стилів чи компонентів ще `npm run build`.

## Що не чіпати

- Папку старого проєкту `../portfolio` (статичний HTML, репозиторій `roman-portfolio`): вона поза цим проєктом, нічого в ній не змінюй і не копіюй звідти код без мого прохання.
- Файли `.env*` і будь-які секрети: не читай, не змінюй, не коміть і не показуй їхні значення.
- `.next`, `public/storybook` і `node_modules`: результат збірки, вручну не редагувати.
- Блок `<!-- BEGIN:nextjs-agent-rules -->` в `AGENTS.md`: його перезаписує `next dev`.

## Посилання

- План сайту: [plan.md](plan.md)
- Опис головної сторінки: [docs/homepage.md](docs/homepage.md)
- Спільне для всіх сторінок (шапка, футер): [docs/layout.md](docs/layout.md)
- Сторінка «Про мене»: [docs/about.md](docs/about.md)
- Сторінка «Контакти»: [docs/contact.md](docs/contact.md)
- Репозиторій: https://github.com/riii63867-alt/portfolio-system
- Живий сайт: https://portfolio-system-phi.vercel.app
- Storybook локально: http://localhost:6006
