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

\`external\` відкриває посилання в новій вкладці й додає \`rel="noopener noreferrer"\`.

### Стани

- **default**: текст \`accent\`, підкреслення.
- **hover**: текст \`accent-alt\`, підкреслення лишається.
- **focus** (клавіша Tab): контур \`accent-alt\`, його не прибирають.

### Токени

Кольори: \`accent\`, \`accent-alt\`. Радіус: \`rounded-control\`.
Власних розмірів тексту й відступів немає.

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
<TextLink href="#contacts">Перейти до контактів</TextLink>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    href: { control: false },
    external: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    href: "https://github.com",
    external: false,
    children: "Мій GitHub",
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
