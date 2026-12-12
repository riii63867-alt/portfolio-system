"use client";

import { useActionState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/Button";
import { Field } from "@/components/Field";
import { TextLink } from "@/components/TextLink";
import { sendContact } from "./contactAction";
import type { ContactField, ContactState } from "./contactAction";
import { motion, primaryHover } from "./HeroActions";

const initialState: ContactState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", message: "" },
};

// While sending, the button stays as it is at rest: this cancels the variant's own hover.
const noHover = "hover:border-accent! hover:bg-accent!";

// Order of the fields on screen, used by the error summary.
const fields: ContactField[] = ["name", "email", "message"];

const fieldId = (field: ContactField) => `contact-${field}`;

// Not `randomUUID`: it is missing on plain http, e.g. a phone on the local network.
const createKey = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

/** Форма контактів: зведення помилок, поля, стани надсилання, успіху й збою. */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContact,
    initialState,
  );
  const summaryRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef<HTMLInputElement>(null);
  // A ref changes at once; `pending` and `disabled` only after the next render.
  const sendingRef = useRef(false);
  const invalid = fields.filter((field) => state.errors[field]);

  // Every answer is a new object, so this runs after each try.
  useEffect(() => {
    sendingRef.current = false;
    if (state.status === "invalid") summaryRef.current?.focus();
  }, [state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (sendingRef.current) {
      event.preventDefault();
      return;
    }
    sendingRef.current = true;
    // A new key for each try. React reads the form data after this handler.
    if (keyRef.current) keyRef.current.value = createKey();
  }

  return (
    <div className="max-w-text">
      {/* Always on the page, so screen readers announce the text put into it. */}
      <div role="status">
        {state.status === "success" ? (
          <p className="border border-line bg-surface p-4 font-sans text-body text-ink">
            Дякую, повідомлення отримав. Відповім на вашу пошту протягом трьох
            робочих днів
          </p>
        ) : null}
        {state.status === "failed" ? (
          <p className="mb-6 border border-danger bg-surface p-4 font-sans text-body text-ink">
            Повідомлення не надіслалось. Спробуйте ще раз або напишіть мені в{" "}
            <TextLink href="https://www.behance.net/romannikola85" external>
              Behance
            </TextLink>
          </p>
        ) : null}
      </div>

      {state.status !== "success" ? (
        <>
          {invalid.length > 0 ? (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="group"
              aria-labelledby="contact-summary-title"
              className="mb-6 scroll-mt-8 border border-danger bg-surface p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-alt"
            >
              <h3
                id="contact-summary-title"
                className="font-display text-lead text-ink"
              >
                Перевірте форму
              </h3>
              <ul className="mt-3 flex flex-col gap-2 font-sans text-body">
                {invalid.map((field) => (
                  <li key={field}>
                    <TextLink href={`#${fieldId(field)}`} standalone>
                      {state.errors[field]}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <form
            action={formAction}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6"
          >
            <Field
              id={fieldId("name")}
              name="name"
              label="Ім'я"
              autoComplete="name"
              defaultValue={state.values.name}
              error={state.errors.name}
            />
            <Field
              id={fieldId("email")}
              name="email"
              type="email"
              label="Ваша пошта"
              autoComplete="email"
              hint="Напишіть свою адресу, на неї я відповім"
              defaultValue={state.values.email}
              error={state.errors.email}
            />
            <Field
              id={fieldId("message")}
              name="message"
              multiline
              label="Повідомлення"
              hint="до 1000 символів"
              defaultValue={state.values.message}
              error={state.errors.message}
            />

            <input ref={keyRef} type="hidden" name="idempotency_key" />

            {/* Honeypot:off screen, out of the Tab order and the accessibility tree. */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-extra">Не заповнюйте це поле</label>
              <input
                id="contact-extra"
                name="extra_check"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="flex flex-col gap-3">
              {/* Button has no native `disabled` prop, so the fieldset sets it while sending. */}
              <fieldset disabled={pending} className="flex flex-col md:items-start">
                <Button
                  type="submit"
                  className={`mx-2 md:mx-0 ${motion} ${pending ? noHover : primaryHover}`}
                >
                  {pending ? "Надсилаю…" : "Надіслати повідомлення"}
                </Button>
              </fieldset>
              <p className="font-sans text-caption text-ink-muted">
                Відповідаю протягом трьох робочих днів
              </p>
            </div>
          </form>
        </>
      ) : null}
    </div>
  );
}
