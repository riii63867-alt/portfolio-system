"use server";

import { Resend } from "resend";

export type ContactField = "name" | "email" | "message";

export type ContactValues = Record<ContactField, string>;

export type ContactState = {
  /** `failed`: поля правильні, але лист не надіслався. */
  status: "idle" | "invalid" | "success" | "failed";
  errors: Partial<ContactValues>;
  /** Введене як є: React скидає некеровані поля після action, тому повертаємо назад. */
  values: ContactValues;
};

const MESSAGE_LIMIT = 1000;
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emptyValues: ContactValues = { name: "", email: "", message: "" };

function read(formData: FormData, key: string) {
  const value = formData.get(key);
  // Line breaks arrive as CRLF; count each as one character.
  return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
}

function validate(values: ContactValues) {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactState["errors"] = {};

  if (!name) errors.name = "Введіть ім'я";

  if (!email) errors.email = "Введіть вашу пошту";
  else if (!EMAIL_FORMAT.test(email)) {
    errors.email = "Введіть пошту у форматі name@example.com";
  }

  if (!message) errors.message = "Напишіть, із чим вам допомогти";
  else if (message.length > MESSAGE_LIMIT) {
    errors.message = "Повідомлення має бути не довшим за 1000 символів";
  }

  return errors;
}

// Errors from Resend may quote the key or an address; keep both out of the logs.
function redact(text: string) {
  return text
    .replace(/re_[A-Za-z0-9_]+/g, "[ключ]")
    .replace(/[^\s@<>()'"]+@[^\s@<>()'"]+/g, "[адреса]");
}

// The form makes 32 hex characters; anything else is ignored.
const KEY_FORMAT = /^[0-9a-f]{32}$/;
const RETRIES = 5;
const RETRY_DELAY_MS = 1000;

async function deliver(values: ContactValues, key: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey) throw new Error("Не задано RESEND_API_KEY");
  if (!to) throw new Error("Не задано CONTACT_EMAIL");

  // The name goes into the subject, so it has to stay on one line.
  const name = values.name.trim().replace(/\s+/g, " ");
  const email = values.email.trim();

  const resend = new Resend(apiKey);
  const letter = {
    from: "Портфоліо <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `Заявка з сайту від ${name}`,
    text: `Ім'я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${values.message.trim()}`,
  };
  // With the same key Resend sends one letter and repeats its first answer.
  const options = KEY_FORMAT.test(key)
    ? { idempotencyKey: `contact-form/${key}` }
    : undefined;

  let { error } = await resend.emails.send(letter, options);

  // A repeat that arrives while the first request is still running: wait for it.
  for (
    let attempt = 0;
    attempt < RETRIES && error?.name === "concurrent_idempotent_requests";
    attempt += 1
  ) {
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    ({ error } = await resend.emails.send(letter, options));
  }

  if (error) throw new Error(`${error.name}: ${error.message}`);
}

/** Перевіряє форму контактів і надсилає заявку листом через Resend. */
export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const success: ContactState = {
    status: "success",
    errors: {},
    values: emptyValues,
  };

  // Honeypot: only bots fill it. Answer as success and do nothing.
  if (read(formData, "extra_check")) return success;

  const values: ContactValues = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    message: read(formData, "message"),
  };
  const errors = validate(values);

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values };
  }

  try {
    await deliver(values, read(formData, "idempotency_key"));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.error(`Заявка з форми не надіслалась. ${redact(reason)}`);
    return { status: "failed", errors: {}, values };
  }

  return success;
}
