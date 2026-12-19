import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        // Storybook prints `disabled` for true; show the explicit value.
        transform: (code: string) =>
          code.replace(/\bdisabled(?=\s|>|\/)/g, "disabled={true}"),
      },
      description: {
        component: `
Кнопка дії зі скошеною (вправо) формою. Текст усередині прямий.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\`, \`secondary\` | \`primary\` |
| \`children\` | текст кнопки | немає |
| \`disabled\` | \`true\` або \`false\` | \`false\` |
| \`disabledReason\` | пояснення, чому кнопка вимкнена | немає |
| \`ref\` | посилання на елемент \`<button>\`, наприклад щоб повернути фокус | немає |
| \`type\` | \`button\`, \`submit\`, \`reset\` | \`button\` |

Решта атрибутів \`<button>\` (\`onClick\`, \`aria-label\` тощо) передаються як є.

### Варіанти

- **primary**: заливка \`accent\`, текст \`canvas\`. Головна дія на екрані.
- **secondary**: заливка \`canvas\`, межа й текст \`accent\`. Другорядна дія.

### Стани

- **default**: як описано вище.
- **hover**: неонове світіння кнопки (\`neon-glow\` і \`neon-accent\` з \`globals.css\`): тонка рамка 1 px і два шари \`box-shadow\`, вузький яскравий і ширший прозоріший. У primary заливка \`accent-alt\`, текст \`canvas\`, межа й світіння жовті (\`accent\`); у secondary межа й світіння \`accent-alt\`, текст і заливка не змінюються. Розмір, \`border-width\` і нахил не змінюються. Стан закладений у самому компоненті, окремих класів на кнопках сторінок немає.
- **focus** (клавіша Tab): те саме світіння, що на hover, плюс контур \`accent-alt\`, його не прибирають.
- **active** (натискання): кнопка трохи стискається (\`motion-safe:active:scale-95\`; при \`prefers-reduced-motion: reduce\` стиску немає). Нахил \`skew-brand\` не змінюється: стиск іде окремою властивістю \`scale\`, а не через \`transform\`.
- Hover, focus і натискання не діють на кнопку, яку вимкнено через \`<fieldset disabled>\` (форма під час надсилання): вона лишається як у спокої.
- **disabled**: заливка \`surface\`, межа й текст \`ink-muted\`. Кнопка має \`aria-disabled="true"\`, тому лишається у фокусі з клавіатури, але клік не спрацьовує. Причину передай у \`disabledReason\`: вона зв'язується з кнопкою через \`aria-describedby\` і читається скрінрідером.

### Рух станів

Усі зміни (hover, focus, натискання) йдуть за 200 мс, клас \`transition-state\` з \`globals.css\`: змінюються колір, заливка, межа, контур, тінь і \`scale\`. Прозорість у переході немає навмисно: нею керує GSAP на вході, і CSS-перехід на ній ламав би появу. Для \`prefers-reduced-motion: reduce\` переходу й стиску немає: стискання при натисканні прибрано зовсім (збільшення при hover немає), кольорові стани (колір, рамка, неонове світіння) лишаються й змінюються одразу.

### Токени

Кольори: \`accent\`, \`accent-alt\`, \`canvas\`, \`ink-muted\`, \`surface\`. Світіння: \`neon-glow\`, \`neon-accent\`.
Текст: \`text-button\`, шрифт \`font-sans\`. Радіус: \`rounded-control\`.
Відступи: \`px-6\`, \`py-3\`.

### Коли використовувати

- Одна primary на екран або блок: головна дія (написати, надіслати).
- Secondary для додаткових дій поруч із primary.
- Для переходу на іншу сторінку краще посилання, а не кнопка.
- Вимикай кнопку лише з поясненням у \`disabledReason\`.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button variant="primary" onClick={send}>Написати мені</Button>
<Button variant="secondary">Мої роботи</Button>
<Button disabled={true} disabledReason="Спочатку заповни форму">Надіслати</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    children: { control: "text", name: "label" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    disabled: true,
    disabledReason: "Кнопка недоступна, поки форму не заповнено",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
