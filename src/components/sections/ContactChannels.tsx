"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { TextLink } from "@/components/TextLink";

const EMAIL = "andrushchenko.studio@gmail.com";
const COPIED_MS = 3000;

type CopyState = "idle" | "copied" | "failed";

/** «Контакти»: пошта з копіюванням і посилання на Behance. */
export function ContactChannels() {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function copyEmail() {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      if (!navigator.clipboard) throw new Error("no clipboard");
      await navigator.clipboard.writeText(EMAIL);
      setState("copied");
      timerRef.current = setTimeout(() => setState("idle"), COPIED_MS);
    } catch {
      setState("failed");
    }
  }

  return (
    <section
      id="contact-channels"
      className="mt-section flex scroll-mt-8 flex-col gap-6"
    >
      <h2 className="font-display text-heading text-ink">
        Як зі мною зв&apos;язатися
      </h2>
      <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <p className="self-start font-sans text-body lg:self-auto">
            <TextLink href={`mailto:${EMAIL}`} standalone>
              {EMAIL}
            </TextLink>
          </p>
          <Button variant="secondary" className="mx-2 lg:mx-0" onClick={copyEmail}>
            {state === "copied" ? "Скопійовано" : "Скопіювати пошту"}
          </Button>
        </div>
        <p className="self-start font-sans text-body lg:self-auto">
          <TextLink href="https://www.behance.net/romannikola85" external standalone>
            Behance
          </TextLink>
        </p>
      </div>
      <p
        role="status"
        className={
          state === "failed" ? "max-w-text font-sans text-body text-danger" : "sr-only"
        }
      >
        {state === "failed" &&
          "Не вдалося скопіювати. Виділіть адресу й скопіюйте вручну."}
        {state === "copied" && "Скопійовано"}
      </p>
    </section>
  );
}
