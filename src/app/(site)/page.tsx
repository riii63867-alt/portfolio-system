import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roman Andrushchenko — UI/UX дизайнер",
  description:
    "Проєктую вебсайти й мобільні застосунки у Figma, збираю й запускаю сайти з Claude Code.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Cases />
      <Process />
      <About />
      <Contacts />
    </>
  );
}
