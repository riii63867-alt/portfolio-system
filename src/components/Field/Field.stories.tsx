import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Field } from "./Field";

const meta = {
  title: "Components/Field",
  component: Field,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Поле форми: мітка завжди над полем, під полем підказка або повідомлення про помилку. Буває однорядковим і багаторядковим.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | текст мітки | немає (обов'язковий) |
| \`name\` | ім'я поля у даних форми | немає (обов'язковий) |
| \`id\` | унікальний id на сторінці | немає (обов'язковий) |
| \`type\` | \`text\`, \`email\` | \`text\` |
| \`multiline\` | \`true\` або \`false\` | \`false\` |
| \`hint\` | підказка під полем | немає |
| \`error\` | текст помилки; порожній рядок означає «помилки немає» | немає |
| \`defaultValue\` | початкове значення | немає |
| \`autoComplete\` | \`name\`, \`email\` тощо | немає |

Поле некероване: значення читається з даних форми за \`name\`. \`defaultValue\` діє лише під час першого показу.

### Варіанти

- **однорядкове**: \`<input>\` з \`type\` \`text\` або \`email\`.
- **багаторядкове**: \`multiline\`, \`<textarea>\`; \`type\` не діє.

### Стани

- **default**: межа \`ink-muted\`, заливка \`canvas\`, текст \`ink\`.
- **hover**: межа \`accent-alt\`.
- **focus**: контур \`accent-alt\`, його не прибирають; межа теж \`accent-alt\`. Те саме під час введення тексту.
- Зміни меж і контуру йдуть за 200 мс (\`transition-state\`), без руху для \`prefers-reduced-motion: reduce\`.
- **заповнене**: у полі є значення, текст \`ink\`. У Controls вмикається через \`defaultValue\`.
- **помилка** (\`error\`): межа \`danger\`, під полем іконка й текст \`danger\`. Підказка в цей час прихована.

### Доступність

- Мітка зв'язана з полем через \`label\` і \`id\`.
- У стані помилки поле має \`aria-invalid="true"\`, а \`aria-describedby\` вказує на текст помилки. Без помилки \`aria-describedby\` вказує на підказку.
- Перед текстом помилки є візуально прихований префікс «Помилка:», тож помилку видно не лише за кольором.
- Атрибутів \`required\` і \`title\` поле не ставить. Перевірку роби у своєму коді, а на \`<form>\` став \`noValidate\`: інакше для \`type="email"\` браузер покаже власну спливну підказку під час надсилання.
- Обов'язковість або необов'язковість поля пиши текстом у мітці чи підказці.

### Токени

Кольори: \`canvas\`, \`ink\`, \`ink-muted\`, \`accent-alt\`, \`danger\`.
Текст: \`text-label\` (мітка), \`text-body\` (значення), \`text-caption\` (підказка й помилка) разом із \`font-sans\`.
Радіус: \`rounded-control\`. Відступи: \`px-4\`, \`py-3\`, \`gap-2\`.

### Коли використовувати

- Для введення тексту у формі: ім'я, пошта, повідомлення.
- Для довгого тексту бери \`multiline\`.
- Не замінюй мітку підказкою: мітка потрібна завжди.
- Для вибору з варіантів чи прапорців цей компонент не підходить.

### Як брати в код

\`\`\`tsx
import { Field } from "@/components/Field";

<form noValidate onSubmit={send}>
  <Field label="Ім'я" name="name" id="contact-name" autoComplete="name" />
  <Field
    label="Пошта"
    name="email"
    id="contact-email"
    type="email"
    autoComplete="email"
    error={emailError}
  />
  <Field label="Повідомлення" name="message" id="contact-message" multiline />
</form>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: false },
    name: { control: false },
    id: { control: false },
    type: { control: false },
    multiline: { control: "boolean" },
    hint: { control: "text" },
    error: { control: "text" },
    defaultValue: { control: "text" },
    autoComplete: { control: "text" },
  },
  args: {
    label: "Пошта",
    name: "email",
    id: "field-email",
    type: "email",
    multiline: false,
    hint: "Відповім на цю адресу",
    error: "",
    defaultValue: "",
    autoComplete: "email",
  },
  // key remounts the field, so a new defaultValue from Controls shows up.
  render: (args) => <Field key={args.defaultValue} {...args} />,
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
