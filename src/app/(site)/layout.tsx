import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { fontDisplay, fontSans } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  // Основа для повних адрес Open Graph картинок.
  metadataBase: new URL("https://portfolio-system-phi.vercel.app"),
  title: "Roman Andrushchenko — сайти для малого бізнесу",
  description:
    "Роблю односторінкові сайти для малого бізнесу: клієнт бачить послуги, ціни, адресу й може подзвонити.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${fontDisplay.variable} ${fontSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink font-sans">
        {/* Без JavaScript перший екран не ховаємо (див. IntroReveal). */}
        <noscript>
          <style>{"[data-intro-root] [data-intro],[data-reveal-root] [data-reveal]{opacity:1!important;clip-path:none!important;animation:none!important}"}</style>
        </noscript>
        <div className="mx-auto w-full max-w-page px-4 md:px-8">
          <PreviewBanner />
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
