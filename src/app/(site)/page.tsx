import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roman Andrushchenko — сайти для малого бізнесу",
  description:
    "Допоможу бізнесу й майстрам отримувати замовлення через сайт. Роблю односторінкові сайти, де видно, що ви пропонуєте, скільки це коштує і як замовити.",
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
