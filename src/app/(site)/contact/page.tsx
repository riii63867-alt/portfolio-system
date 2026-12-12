import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Контакти — Roman Andrushchenko",
  description:
    "Напишіть Roman Andrushchenko про свою задачу: форма, пошта й інші способи зв'язку.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactIntro />
      <ContactChannels />
      <ContactFormSection />
    </>
  );
}
