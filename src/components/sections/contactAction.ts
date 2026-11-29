"use server";

export type ContactField = "name" | "email" | "message";

export type ContactValues = Record<ContactField, string>;

export type ContactState = {
  /** `failed` поки не повертається: з'явиться разом із надсиланням листа. */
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

/** Перевіряє форму контактів. Листа поки не надсилає. */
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

  return success;
}
