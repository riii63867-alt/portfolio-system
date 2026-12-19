import { gsap } from "@/lib/gsap";
import { parallax } from "@/lib/motion";

/**
 * Фото трохи рухається за скролом: картинка всередині контейнера зсувається,
 * а запас масштабу ховає краї. Викликати всередині useGSAP/matchMedia,
 * щоб анімація очищалась автоматично.
 */
export function addParallax(container: HTMLElement) {
  const img = container.querySelector("img");
  if (!img) return;
  gsap.fromTo(
    img,
    { yPercent: -parallax.shift, scale: parallax.scale },
    {
      yPercent: parallax.shift,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    },
  );
}
