import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-page px-4 md:px-8">
      <Header />
      <main>
        <Hero />
        <Cases />
        <Process />
        <About />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
