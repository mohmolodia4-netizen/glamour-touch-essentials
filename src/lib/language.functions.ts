import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

import type { Lang } from "@/lib/i18n";

export const getPreferredLanguage = createServerFn({ method: "GET" }).handler((): Lang => {
  return getCookie("glamour-touch-lang") === "ar" ? "ar" : "fr";
});
