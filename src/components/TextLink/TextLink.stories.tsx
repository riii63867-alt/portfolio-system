import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextLink } from "./TextLink";

const meta = {
  title: "Components/TextLink",
  component: TextLink,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Текстове посилання всередині речення, абзацу або списку контактів. Шрифт і розмір бере від тексту навколо.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`href\` | адреса посилання | немає (обов'язковий) |
| \`children\` | текст посилання | немає (обов'язковий) |
| \`external\` | \`true\` або \`false\` | \`false\` |
| \`standalone\` | \`true\` або \`false\` | \`false\` |

\`external\` відкриває посилання в новій вкладці й додає \`rel="noopener noreferrer"\`.

\`standalone\` для окремого посилання (список контактів, футер, зведення помилок): зона натискання не нижча за 44 px. Посиланню всередині речення його не став.

### Стани

- **default**: текст \`accent\`, підкреслення.
- **hover**: текст \`accent-alt\` і неонове світіння \`neon-text-alt\` (два шари \`text-shadow\`: вузький яскравий і ширший прозоріший), підкреслення лишається 1 px.
- **focus** (клавіша Tab): те саме світіння, підкреслення товщає до 2 px. Прямокутного контуру (outline) немає: його замінюють товщe підкреслення й світіння.
- Перехід 200 мс (\`transition-state\`). Розмір, положення й розрив рядків не змінюються: \`text-shadow\` і товщина підкреслення не впливають на розкладку. Без руху для \`prefers-reduced-motion: reduce\`.

### Токени

Кольори: \`accent\`, \`accent-alt\`. Радіус: \`rounded-control\`. Світіння: \`neon-text-alt\` з \`globals.css\`.
Власних розмірів тексту немає. Відступ лише зі \`standalone\`: \`py-3\`.

### Коли використовувати

- Для переходу на іншу сторінку, якір чи зовнішній сайт прямо з тексту.
- Для зовнішніх сайтів став \`external\` і пиши в тексті, куди веде посилання (а не «тут»).
- Для дій (надіслати, відкрити меню) бери \`Button\`.
- Для пунктів головного меню бери \`Navigation\`.

### Як брати в код

\`\`\`tsx
import { TextLink } from "@/components/TextLink";

<p>
  Код проєкту є на{" "}
  <TextLink href="https://github.com" external>GitHub</TextLink>.
</p>
<TextLink href="#contacts" standalone>Перейти до контактів</TextLink>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    href: { control: false },
    external: { control: "boolean" },
    standalone: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    href: "https://github.com",
    external: false,
    standalone: false,
    children: "Мій GitHub",
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
