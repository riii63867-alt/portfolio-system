import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roman Andrushchenko — сайти для малого бізнесу",
  description:
    "Роблю односторінкові сайти для малого бізнесу: клієнт бачить послуги, ціни, адресу й може подзвонити.",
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
