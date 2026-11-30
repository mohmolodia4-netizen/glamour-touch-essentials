import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function StorefrontRouteError(_props: ErrorComponentProps) {
  const router = useRouter();
  const { t } = useI18n();

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-5 text-center">
      <p className="text-sm text-muted-foreground">{t("err.generic")}</p>
      <Button variant="outline" className="rounded-sm" onClick={() => void router.invalidate()}>
        {t("common.retry")}
      </Button>
    </main>
  );
}

export function StorefrontNotFound() {
  const { t } = useI18n();

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-5 text-center">
      <h1 className="font-display text-3xl text-foreground">{t("product.notFound")}</h1>
      <Button asChild variant="outline" className="rounded-sm">
        <Link to="/boutique">{t("product.back")}</Link>
      </Button>
    </main>
  );
}
