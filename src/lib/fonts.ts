import type { Lang } from "@/lib/i18n";

// Only the weights the storefront uses. Cormorant 500 covers semibold display titles as before.
export const LATIN_FONTS_CSS =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;500&family=Jost:wght@400;500&display=swap";
export const ARABIC_FONTS_CSS =
  "https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600&display=swap";

// Variable WOFF2 files (one per family covers every weight) for the first screen.
export const FONT_PRELOADS: Record<Lang, string[]> = {
  fr: [
    "https://fonts.gstatic.com/s/cormorantgaramond/v21/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtKky2F7g.woff2",
    "https://fonts.gstatic.com/s/jost/v20/92zatBhPNqw73oTd4jQmfxI.woff2",
  ],
  ar: ["https://fonts.gstatic.com/s/cairo/v31/SLXVc1nY6HkvangtZmpQdkhzfH5lkSscQyyS8p4_RHH1.woff2"],
};

/** Inline-script source: injects font CSS without blocking first paint. */
export const fontLoaderSource = (langExpr: string) =>
  `(function(l){function a(h){if(document.querySelector('link[data-font="'+h+'"]'))return;var k=document.createElement("link");k.rel="stylesheet";k.href=h;k.dataset.font=h;document.head.appendChild(k);}a(${JSON.stringify(LATIN_FONTS_CSS)});if(l==="ar")a(${JSON.stringify(ARABIC_FONTS_CSS)});})(${langExpr});`;

/** Loads the Arabic font when the visitor switches language. */
export function ensureLanguageFonts(lang: Lang) {
  if (typeof document === "undefined" || lang !== "ar") return;
  if (document.querySelector(`link[data-font="${ARABIC_FONTS_CSS}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = ARABIC_FONTS_CSS;
  link.dataset["font"] = ARABIC_FONTS_CSS;
  document.head.appendChild(link);
}
