import { AboutCta } from "@/components/sections/AboutCta";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutTools } from "@/components/sections/AboutTools";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Про мене — Roman Andrushchenko",
  description:
    "Дизайнер сайтів із Харкова: досвід, навички й те, як зі мною працювати.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <AboutExperience />
      <AboutTools />
      <AboutFacts />
      <AboutCta />
    </>
  );
}
