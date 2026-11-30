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
