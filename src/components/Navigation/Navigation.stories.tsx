import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent, within } from "storybook/test";
import { Navigation } from "./Navigation";

const brand = { label: "Roman Andrushchenko", href: "/" };

const items = [
  { label: "Роботи", href: "/work" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
    docs: {
      description: {
        component: `
Навігація сайту: ім'я зліва і пункти меню. Від 1024 px пункти стоять в один рядок, кнопки меню немає. На 375 і 768 px справа кнопка «Меню», а пункти відкриваються поверх сторінки. Щоб побачити вузьку версію, увімкни Viewport у тулбарі Storybook (є й готові історії \`MenuClosed\` та \`MenuOpen\`).

Компонент клієнтський (\`'use client'\` лише в його файлі): поточну сторінку він бере з \`usePathname\`. У Storybook її задає \`parameters.nextjs.navigation.pathname\`, а \`parameters.nextjs.appDirectory: true\` вмикає App Router.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`brand\` | \`{ label, href }\`: ім'я зліва, посилання на головну | немає |
| \`items\` | масив \`{ label, href }\`: текст і адреса пункту | немає |
| \`label\` | назва навігації для скрінрідера (\`aria-label\`) | «Головна навігація» |

Адреси сайту: ім'я → \`/\`, «Роботи» → \`/work\`, «Про мене» → \`/about\`, «Контакти» → \`/contact\`. Усі переходи через \`Link\` з \`next/link\`.

### Стани пункту

- **default**: текст \`ink\`, рамка прозора.
- **hover**: текст і рамка-кільце \`accent-alt\`.
- **focus** (клавіша Tab): текст \`accent-alt\` і контур \`accent-alt\`, його не прибирають.
- **active**: текст \`accent\` і \`aria-current="page"\`. Пункт, адреса якого збігається з поточною сторінкою (за \`usePathname\`). На \`/\` активне ім'я. Адреси з якорем (\`/#cases\`) ведуть усередину сторінки, тому активними не стають.

Контраст \`accent-alt\` на фоні \`canvas\` не менший за 3:1.

### Кнопка меню (до 1024 px)

Це \`Button\` з \`variant="secondary"\` (скошена форма, жовтий кант, стани як у кнопки). Патерн disclosure (W3C APG), без \`role="menu"\` і \`role="menuitem"\`.

- Кнопка \`<button>\` з назвою «Меню», \`aria-expanded\` \`false\` або \`true\`, \`aria-controls\` з id списку. Іконка (бургер або хрестик) змінюється разом з \`aria-expanded\`.
- Закрите меню сховане повністю (\`display: none\`, клас \`hidden\`), список лишається в коді.
- Відкрита панель є паралелограмом із тим самим нахилом, що в кнопок (\`--skew-angle\`), і кантом \`accent\`: клас \`skew-panel\` з \`globals.css\`. Текст пунктів рівний.
- Enter і пробіл відкривають і закривають меню. Tab і Shift+Tab ходять по пунктах.
- Escape закриває меню й повертає фокус на кнопку.
- Меню закривається, коли змінюється адреса, і після натискання будь-якого пункту, зокрема поточної сторінки.
- Поле натискання кнопки й кожного пункту не менше 44×44 px, іконка не збільшується.

### Семантика

Елемент \`<nav>\` з \`aria-label\`, усередині ім'я-посилання, кнопка й список \`<ul>\` з пунктами \`<li>\` і посиланнями.

### Токени

Кольори: \`ink\`, \`accent\`, \`accent-alt\`, \`accent\` (кант меню), \`canvas\` (фон меню). Кольори й форму кнопки дає \`Button\`.
Текст: \`text-label\` і \`text-button\` разом із \`font-sans\`, \`text-lead\` разом із \`font-display\` для імені.
Радіус: \`rounded-control\`. Відступи: \`px-4\`, \`py-3\`, \`gap-2\`, \`gap-4\`.

### Коли використовувати

- Одна головна навігація в шапці, у \`src/app/(site)/layout.tsx\` через \`Header\`.
- Для дій (відправити, відкрити форму) бери \`Button\`, а не пункт меню.
- Пунктів має бути небагато (до п'яти): інакше вузьке меню стане довгим.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation
  brand={{ label: "Roman Andrushchenko", href: "/" }}
  items={[
    { label: "Роботи", href: "/work" },
    { label: "Про мене", href: "/about" },
    { label: "Контакти", href: "/contact" },
  ]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    brand: { control: "object" },
    items: { control: "object" },
    label: { control: "text" },
  },
  args: {
    brand,
    items,
    label: "Головна навігація",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

const narrow = { viewport: { value: "mobile1", isRotated: false } };

/** Головна: активне ім'я. Змінюй ширину через Viewport. */
export const Playground: Story = {};

/** Активний пункт на `/about`. */
export const ActiveAbout: Story = {
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
};

/** Активний пункт на `/contact`. */
export const ActiveContact: Story = {
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/contact" } } },
};

/** Вузький екран, меню закрите: aria-expanded="false", список схований. */
export const MenuClosed: Story = {
  globals: narrow,
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
};

/** Вузький екран, меню відкрите поверх сторінки: aria-expanded="true". */
export const MenuOpen: Story = {
  globals: narrow,
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Меню" }));
  },
};
