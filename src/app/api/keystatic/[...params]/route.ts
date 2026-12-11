import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// У GitHub-режимі makeRouteHandler кидає помилку, якщо немає змінних
// KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET і KEYSTATIC_SECRET.
// Створюємо обробник на першому запиті, щоб збірка проходила й без них.
let handlers: ReturnType<typeof makeRouteHandler> | undefined;

function getHandlers() {
  handlers ??= makeRouteHandler({ config });
  return handlers;
}

export const GET = (
  ...args: Parameters<ReturnType<typeof makeRouteHandler>["GET"]>
) => getHandlers().GET(...args);

export const POST = (
  ...args: Parameters<ReturnType<typeof makeRouteHandler>["POST"]>
) => getHandlers().POST(...args);
