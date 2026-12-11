import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";

export default function ContactPage() {
  return (
    <>
      <ContactIntro />
      <ContactChannels />
      <ContactFormSection />
    </>
  );
}
