"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { ScrollReveal } from "./ScrollReveal";

/** «Про мене»: заклик написати. Button — це <button>, тому перехід через router. */
export function AboutCta() {
  const router = useRouter();

  return (
    <ScrollReveal>
    <section
      id="about-cta"
      className="mt-section flex scroll-mt-8 flex-col items-start gap-6"
    >
      <h2 data-reveal="title" className="font-display text-heading text-ink">
        Потрібен сайт для вашої справи? Напишіть мені
      </h2>
      <div data-reveal="text" className="flex w-full flex-col md:w-auto md:flex-row">
        <Button className="mx-2 md:mx-0" onClick={() => router.push("/contact")}>Написати мені</Button>
      </div>
    </section>
    </ScrollReveal>
  );
}
