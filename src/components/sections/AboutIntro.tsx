import Image from "next/image";
import portrait from "@/assets/roman-portrait-final.jpg";
import { IntroReveal } from "./IntroReveal";

/** «Про мене»: вступ з фото й біо. */
export function AboutIntro() {
  return (
    <IntroReveal>
    <section
      id="about-intro"
      className="grid scroll-mt-8 gap-6 pt-8 lg:grid-cols-2 lg:gap-8"
    >
      <div data-intro="photo" data-parallax className="relative aspect-4/5 overflow-hidden w-full md:w-1/2 lg:w-full">
        <Image
          src={portrait}
          alt="Портрет дизайнера Roman Andrushchenko"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-6 lg:justify-center">
        <p data-intro="text" className="font-sans text-body text-ink-muted">Roman Andrushchenko</p>
        <h1 data-intro="title" className="font-display text-heading text-ink">
          Роблю так, щоб на вашому сайті було легко знайти потрібне і
          зв&apos;язатися
        </h1>
        <p data-intro="text" className="max-w-text font-sans text-body text-ink">
          Я дизайнер сайтів із Харкова. Мені подобається створювати щось цікаве:
          підбір кольорів і зображень та побудова зручного шляху для клієнта. Беруся
          за проєкти для малого бізнесу: від першого малюнка до готового сайту.
        </p>
      </div>
    </section>
    </IntroReveal>
  );
}
