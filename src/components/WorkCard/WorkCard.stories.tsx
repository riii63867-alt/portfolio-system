import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-placeholder.svg";
import { WorkCard } from "./WorkCard";

// Static imports are a string in Storybook and an object in Next.js; Controls need a string.
const coverSrc = typeof cover === "string" ? cover : cover.src;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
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
Картка роботи в списку портфоліо: обкладинка, назва, короткий опис і, за потреби, роль, теги та рік. Уся картка є одним посиланням (\`<a>\`), назва виводиться заголовком \`<h3>\` або \`<h2>\`.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва роботи | немає |
| \`description\` | короткий опис | немає |
| \`imageSrc\` | обкладинка: шлях, адреса або імпорт з \`src/assets\` | немає |
| \`imageAlt\` | альтернативний текст обкладинки | немає |
| \`href\` | адреса кейсу | немає |
| \`disabled\` | \`true\` або \`false\` | \`false\` |
| \`disabledReason\` | пояснення, чому картка вимкнена | немає |
| \`workRole\` | роль автора, рядок «Роль: …» під назвою | немає |
| \`tags\` | масив тегів під описом | немає |
| \`year\` | рік роботи, справа під описом | немає |
| \`headingLevel\` | \`2\` (одразу під \`<h1>\`) або \`3\` | \`3\` |

Обкладинка завжди має пропорцію \`aspect-cover\`, картинка обрізається по краях. Обкладинка з адресою \`/preview/…\` (превʼю чернеток) виводиться без оптимізатора Next.js. Картка займає всю висоту клітинки сітки (\`h-full\`), тож у ряду картки однакової висоти, а вміст вирівняний зверху.

### Стани

- **default**: рамка \`line\`, заливка \`surface\`, назва \`ink\`, опис \`ink-muted\`.
- **hover**: рамка й назва стають \`accent-alt\`, рамка лишається тонкою (1 px) і яскравою, а навколо неї неонове світіння \`accent-alt\` (\`neon-glow\`): вузький яскравий шар біля рамки й ширший прозоріший, що плавно згасає. Розмір картки не змінюється: це \`box-shadow\`, не \`border-width\`.
- **focus** (клавіша Tab): кільце \`accent-alt\`, його не прибирають; рамка й світіння як на hover, плюс контур.
- **active** (натискання): картка трохи стискається (\`motion-safe:active:scale-98\`; при \`prefers-reduced-motion: reduce\` стиску немає).
- Усі зміни йдуть за 200 мс (\`transition-state\`), без переходу для \`prefers-reduced-motion: reduce\`: стискання прибрано зовсім, кольорові стани й світіння лишаються.
- **disabled**: робота ще без кейсу. Картка має \`aria-disabled="true"\` і лишається у фокусі з клавіатури, але посилання не веде нікуди (адреса \`href\` не виводиться). Причина з \`disabledReason\` показана під карткою й зв'язана з нею через \`aria-describedby\`. Рамка й назва \`ink-muted\`, обкладинка сіра, hover не змінює вигляд.

### Токени

Кольори: \`line\`, \`surface\`, \`ink\`, \`ink-muted\` (також межа тегів), \`accent-alt\` (також текст тегів).
Текст: \`text-lead\` разом із \`font-display\` для назви, \`text-body\` і \`text-caption\` (роль, теги, рік) разом із \`font-sans\`.
Радіуси: \`rounded-card\`, \`rounded-control\` (теги). Пропорція: \`aspect-cover\`. Відступи: \`p-4\`, \`gap-4\`, \`gap-2\`, \`px-3\`, \`py-2\`.

### Коли використовувати

- У списку робіт на головній і на сторінці портфоліо.
- Для кожної роботи окрема картка; назва має бути унікальною й зрозумілою без обкладинки.
- Для роботи без готового кейсу став \`disabled\` і завжди пиши \`disabledReason\`.
- Для інших посилань (меню, кнопки дій) картка не підходить.

### Як брати в код

\`\`\`tsx
import { WorkCard } from "@/components/WorkCard";
import cover from "@/assets/cover.jpg";

<WorkCard
  title="Назва роботи"
  description="Короткий опис."
  imageSrc={cover}
  imageAlt="Екран застосунку"
  href="/work/case"
  workRole="UI/UX дизайнер"
  tags={["Mobile app", "HR"]}
  year={2026}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    imageSrc: { control: "text" },
    imageAlt: { control: "text" },
    href: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    workRole: { control: "text" },
    tags: { control: "object" },
    year: { control: "number" },
    headingLevel: { control: "inline-radio", options: [2, 3] },
  },
  args: {
    title: "Мобільний банк для студентів",
    description:
      "Редизайн застосунку: від аналізу конкурентів і шляху користувача до макета.",
    imageSrc: coverSrc,
    imageAlt: "Екрани мобільного застосунку",
    href: "/works/student-bank",
    disabled: false,
    workRole: "UI/UX дизайнер",
    tags: ["Mobile app", "Fintech"],
    year: 2026,
    headingLevel: 3,
    disabledReason: "Кейс ще в роботі й з'явиться пізніше",
  },
  decorators: [
    (Story) => (
      <div className="w-1/2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
