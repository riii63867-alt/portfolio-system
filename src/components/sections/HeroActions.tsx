"use client";

import { Button } from "@/components/Button";

// Button renders a <button>, so anchor jumps are done here instead of nesting a link inside it.
function jumpTo(hash: string) {
  window.location.hash = hash;
}

/** Дві кнопки героя: перша веде до контактів, друга до робіт. */
export function HeroActions() {
  return (
    <div data-intro="actions" className="flex flex-col gap-4 md:flex-row md:flex-wrap">
      <Button
        className="mx-2 md:mx-0"
        onClick={() => jumpTo("#contacts")}
      >
        Обговорити проєкт
      </Button>
      <Button
        variant="secondary"
        className="mx-2 md:mx-0"
        onClick={() => jumpTo("#cases")}
      >
        Дивитися роботи
      </Button>
    </div>
  );
}
