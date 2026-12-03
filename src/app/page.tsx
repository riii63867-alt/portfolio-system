import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";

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
