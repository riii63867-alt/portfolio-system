"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { TextLink } from "@/components/TextLink";
import { ScrollReveal } from "./ScrollReveal";

const EMAIL = "andrushchenko.studio@gmail.com";
const COPIED_MS = 3000;

type CopyState = "idle" | "copied" | "failed";

/** Запасний спосіб: тимчасове поле й execCommand. Повертає, чи вдалося. */
function copyWithField(text: string): boolean {
  const previousFocus = document.activeElement;
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.tabIndex = -1;
  field.className = "sr-only";
  document.body.appendChild(field);
  try {
    field.focus({ preventScroll: true });
    field.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus({ preventScroll: true });
    }
  }
}

async function copyText(text: string): Promise<boolean> {
  try {
    // Без Clipboard API тут буде TypeError, і спрацює запасний спосіб.
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyWithField(text);
  }
}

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
    if (await copyText(EMAIL)) {
      setState("copied");
      timerRef.current = setTimeout(() => setState("idle"), COPIED_MS);
    } else {
      setState("failed");
    }
  }

  return (
    <ScrollReveal>
    <section
      id="contact-channels"
      className="mt-section flex scroll-mt-8 flex-col gap-6"
    >
      <h2 data-reveal="title" className="font-display text-heading text-ink">
        Як зі мною зв&apos;язатися
      </h2>
      <div data-reveal="text" className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-8">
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
    </ScrollReveal>
  );
}
