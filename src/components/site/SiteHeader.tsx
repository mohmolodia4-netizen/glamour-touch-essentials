import { useI18n } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Menu, ShoppingBag } from "lucide-react";
import { lazy, Suspense, useState } from "react";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { categoriesQuery, publicSettingsQuery } from "@/lib/store";
import { useCart } from "@/lib/cart";
import { useFeature } from "@/lib/features";

const CartDrawer = lazy(() =>
  import("@/components/cart/CartDrawer").then((m) => ({ default: m.CartDrawer })),
);

/** Same look as the drawer trigger, shown until the drawer code arrives. */
function CartButtonFallback() {
  const { count } = useCart();
  const { t } = useI18n();
  return (
    <Button variant="ghost" size="icon" aria-label={t("cart.label")} className="relative">
      <ShoppingBag className="size-5" />
      {count > 0 ? (
        <span className="absolute -end-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
          {count}
        </span>
      ) : null}
    </Button>
  );
}

const navLinks = [
  { to: "/", label: "nav.home" },
  { to: "/boutique", label: "nav.shop" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { t, lang, setLang } = useI18n();
  const { data: settings } = useQuery(publicSettingsQuery());
  const { data: categories = [] } = useQuery(categoriesQuery());
  const cartOn = useFeature("cart", true);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={t("nav.openMenu")}
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <nav className="mt-10 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="rounded-sm px-3 py-3 text-sm uppercase tracking-[0.18em] text-foreground hover:bg-secondary"
                >
                  {t(link.label)}
                </Link>
              ))}
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to="/boutique"
                  search={{ categorie: category.slug }}
                  onClick={() => setOpen(false)}
                  className="rounded-sm px-3 py-3 text-sm text-muted-foreground hover:bg-secondary"
                >
                  {category.name}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-xs uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <Link to="/" className="flex min-w-0 flex-col items-center text-center" aria-label={settings?.site_name || "Glamour Touch"}>
          <span className="flex h-10 w-36 items-center justify-center">
            {settings?.logo_url ? (
              <img src={settings.logo_url} alt={settings.site_name || "Glamour Touch"} className="size-full object-contain" />
            ) : (
              <span className="font-display text-xl leading-none text-primary sm:text-2xl">
                {settings?.site_name || "Glamour Touch"}
              </span>
            )}
          </span>
          <span className="mt-1 h-3 max-w-36 truncate text-[9px] leading-3 uppercase text-muted-foreground sm:max-w-56">
            {settings?.site_tagline || t("brand.tagline")}
          </span>
        </Link>

        <div className="flex items-center justify-end gap-4 md:w-40">
          {settings?.whatsapp ? (
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="hidden text-xs uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary md:inline"
            >
              {t("nav.contact")}
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setLang(lang === "fr" ? "ar" : "fr")}
            aria-label={t("lang.switchLabel")}
            className="rounded-sm border border-border px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            {t("lang.switch")}
          </button>
          {cartOn ? (
            <Suspense fallback={<CartButtonFallback />}>
              <CartDrawer />
            </Suspense>
          ) : null}
        </div>
      </div>
    </header>
  );
}
