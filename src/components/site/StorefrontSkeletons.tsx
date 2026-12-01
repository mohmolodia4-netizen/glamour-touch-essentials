import { Skeleton } from "@/components/ui/skeleton";

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-6 lg:grid-cols-4" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index}>
          <Skeleton className="aspect-4/5 w-full rounded-sm" />
          <div className="mt-4 flex min-h-14 flex-col items-center justify-center gap-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/3" />
          </div>
          <Skeleton className="mt-3 h-9 w-full rounded-sm" />
        </div>
      ))}
    </div>
  );
}

export function CategoryGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-5 lg:grid-cols-4" aria-hidden="true">
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} className="aspect-square w-full rounded-sm" />
      ))}
    </div>
  );
}

function SectionTitleSkeleton() {
  return (
    <div className="mb-10 flex flex-col items-center" aria-hidden="true">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-3 h-9 w-52" />
      <div className="mt-4 h-px w-16 bg-primary/40" />
    </div>
  );
}

export function HomePageSkeleton() {
  return (
    <>
      <section className="surface-hero">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="flex min-h-64 flex-col items-center justify-center md:min-h-80 md:items-start">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="mt-5 h-14 w-64 max-w-full" />
            <Skeleton className="mt-5 h-5 w-56 max-w-full" />
            <Skeleton className="mt-8 h-12 w-40 rounded-sm" />
          </div>
          <Skeleton className="aspect-4/3 w-full rounded-sm" />
        </div>
      </section>
      <main className="mx-auto max-w-6xl px-5 py-20">
        <section className="mb-24">
          <SectionTitleSkeleton />
          <ProductGridSkeleton />
        </section>
        <section className="mb-24">
          <SectionTitleSkeleton />
          <CategoryGridSkeleton />
        </section>
        <section>
          <SectionTitleSkeleton />
          <ProductGridSkeleton />
        </section>
      </main>
    </>
  );
}

export function BoutiquePageSkeleton() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <div className="flex flex-col items-center" aria-hidden="true">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="mt-3 h-10 w-56" />
        <Skeleton className="mt-8 h-9 w-64 max-w-full" />
      </div>
      <div className="mt-12">
        <ProductGridSkeleton />
      </div>
    </main>
  );
}

export function ProductPageSkeleton() {
  return (
    <div className="grid w-full gap-10 lg:grid-cols-2" aria-hidden="true">
      <Skeleton className="aspect-4/5 w-full rounded-sm" />
      <div className="min-w-0">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="mt-4 h-7 w-1/3" />
        <Skeleton className="mt-6 h-20 w-full" />
        <Skeleton className="mt-8 h-[38rem] w-full rounded-sm" />
      </div>
    </div>
  );
}
