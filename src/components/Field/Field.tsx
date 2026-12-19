import type { InputHTMLAttributes } from "react";

export type FieldProps = {
  /** Текст мітки над полем. */
  label: string;
  /** Ім'я поля у формі: під ним значення потрапляє в дані форми. */
  name: string;
  /** Унікальний id поля на сторінці: зв'язує мітку, підказку й помилку. */
  id: string;
  /** Тип однорядкового поля. Для багаторядкового не діє. */
  type?: "text" | "email";
  /** Багаторядкове поле (`<textarea>`) замість однорядкового. */
  multiline?: boolean;
  /** Підказка під полем. Видима, поки немає помилки. */
  hint?: string;
  /** Текст помилки. Непорожнє значення вмикає стан помилки. */
  error?: string;
  /** Початкове значення поля. */
  defaultValue?: string;
  /** Атрибут `autocomplete`, наприклад `name` або `email`. */
  autoComplete?: InputHTMLAttributes<HTMLInputElement>["autoComplete"];
};

// Shared by input and textarea: control radius, body text, visible focus ring.
const control =
  "w-full rounded-control border bg-canvas px-4 py-3 font-sans text-body text-ink " +
  "transition-state focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-accent-alt";

const controlDefault =
  "border-ink-muted hover:border-accent-alt focus:border-accent-alt";
const controlError = "border-danger";

/**
 * Поле форми з міткою, підказкою й повідомленням про помилку.
 * Повну інструкцію дивись на вкладці Docs.
 */
export function Field({
  label,
  name,
  id,
  type = "text",
  multiline = false,
  hint,
  error,
  defaultValue,
  autoComplete,
}: FieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const hasError = Boolean(error);
  const hasHint = !hasError && Boolean(hint);

  const shared = {
    id,
    name,
    defaultValue,
    autoComplete: autoComplete || undefined,
    "aria-invalid": hasError ? true : undefined,
    "aria-describedby": hasError ? errorId : hasHint ? hintId : undefined,
    className: `${control} ${hasError ? controlError : controlDefault}`,
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-sans text-label text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={4} />
      ) : (
        <input {...shared} type={type} />
      )}
      {hasError ? (
        <p
          id={errorId}
          className="flex items-center gap-2 font-sans text-caption text-danger"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 7V13M12 17V17.01" />
          </svg>
          <span>
            <span className="sr-only">Помилка: </span>
            {error}
          </span>
        </p>
      ) : null}
      {hasHint ? (
        <p id={hintId} className="font-sans text-caption text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
